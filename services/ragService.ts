
import { supabase } from './supabaseClient';
import type { FileMetadata, StructuredResponse } from '../types';
import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

/**
 * Describes an image using Gemini to make it searchable in the KB.
 */
async function describeImage(base64Data: string, mimeType: string): Promise<string> {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-lite-latest',
            contents: [
                {
                    parts: [
                        { text: "Analyze this property document, floor plan, or image. Extract all relevant information about the property, Vastu compliance, layout details, and specifications. Provide a detailed summary suitable for a searchable real estate knowledge base." },
                        { inlineData: { data: base64Data, mimeType: mimeType } }
                    ]
                }
            ]
        });
        return response.text || "Image analyzed with no text results.";
    } catch (err) {
        console.error("Image analysis failed:", err);
        return "Failed to extract property information from image.";
    }
}

/**
 * Searches the knowledge base for content relevant to the query.
 */
export async function searchKnowledgeBase(query: string): Promise<string[]> {
    try {
        let { data, error } = await supabase.rpc('match_documents_text', {
            query_text: query,
            match_count: 5
        });

        const results = (data as any[])?.map(item => item.content) || [];

        if (results.length === 0) {
            const { data: files } = await supabase.from('files').select('file_name');
            if (files && files.length > 0) {
                return [`You have these property documents: ${files.map(f => f.file_name).join(', ')}.`];
            }
        }
        return results;
    } catch (err) {
        console.error('Error during knowledge base search:', err);
        return [];
    }
}

export async function addDocument(content: string, fileName: string, isImage: boolean = false, base64?: string, mimeType?: string): Promise<any> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('You must be logged in to upload documents.');

    let finalContent = content;
    if (isImage && base64 && mimeType) {
        finalContent = await describeImage(base64, mimeType);
    }

    const { data: fileData, error: insertError } = await supabase
        .from('files')
        .insert([{ file_name: fileName, user_id: user.id }])
        .select()
        .single();

    if (insertError) {
        throw new Error(`Failed to save document metadata: ${insertError.message}`);
    }

    // Create manual chunk for searchability
    await supabase.from('document_chunks').insert([
        { file_id: fileData.id, content: finalContent, user_id: user.id }
    ]);

    return fileData;
}

export async function getFilesMetadata(): Promise<FileMetadata[]> {
    const { data, error } = await supabase
        .from('files')
        .select('*')
        .order('uploaded_at', { ascending: false });

    if (error) throw error;
    return data || [];
}

export async function deleteFile(id: string): Promise<void> {
    const { error } = await supabase.from('files').delete().eq('id', id);
    if (error) throw error;
}

export async function askQuestion(query: string, chatHistory: string = "", image?: { data: string; mimeType: string }): Promise<{ response: StructuredResponse; }> {
    try {
        const contextChunks = await searchKnowledgeBase(query);
        const contextString = contextChunks.length > 0
            ? `\n\n[PROPERTY INFORMATION & VASTU GUIDELINES]:\n${contextChunks.join('\n---\n')}\n[END INFORMATION]`
            : "\n\n(Note: No specific matching records found for this query.)";

        const responseSchema = {
            type: Type.OBJECT,
            properties: {
                summary: {
                    type: Type.STRING,
                    description: "A warm, comforting response in the USER'S SAME LANGUAGE. Explain things simply."
                },
                reasoningCard: {
                    type: Type.OBJECT,
                    nullable: true,
                    properties: {
                        propertyType: { type: Type.STRING, description: "Type of property if discussed (residential, commercial, plot, etc.)" },
                        vastuAnalysis: { type: Type.STRING, description: "Vastu Shastra insights and recommendations if relevant" },
                        keyPoints: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Important points about the property or query" },
                        recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Property recommendations or next steps" },
                        vastuTips: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Vastu tips for home/property if applicable" },
                        locationInsights: { type: Type.STRING, nullable: true, description: "Location-based insights if discussed" },
                        nextSteps: { type: Type.STRING, description: "What the user should do next or questions to consider" }
                    },
                    required: ["keyPoints", "recommendations", "nextSteps"]
                }
            },
            required: ["summary"]
        };

        const promptText = `
        You are GharSathi, a knowledgeable and friendly real estate guide specializing in Vastu Shastra.
        
        CRITICAL RULES:
        1. LANGUAGE: Respond in the EXACT SAME LANGUAGE as the user's question.
        2. NO JARGON: Use simple, everyday words about real estate and property.
        3. PROPERTY KNOWLEDGE: Use the provided [PROPERTY INFORMATION & VASTU GUIDELINES] when relevant to answer questions.
        
        CONTEXT FROM DOCUMENTS:
        ${contextString}

        CHAT HISTORY:
        ${chatHistory}
        
        USER'S QUESTION: "${query}"
        `;

        const contents: any[] = [];
        const parts: any[] = [{ text: promptText }];

        if (image) {
            parts.push({
                inlineData: {
                    data: image.data,
                    mimeType: image.mimeType
                }
            });
        }

        contents.push({ role: 'user', parts });

        const result = await ai.models.generateContent({
            model: "gemini-3-pro-preview",
            contents: contents,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });

        return { response: JSON.parse(result.text) };

    } catch (error) {
        console.error("Error generating response:", error);
        return { response: { summary: "I'm having a little trouble accessing the property information right now, but I'm here to help. What would you like to know about real estate or Vastu?" } };
    }
}
