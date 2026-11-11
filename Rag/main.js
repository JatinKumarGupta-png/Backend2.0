import {PDFParse} from 'pdf-parse';
import {RecursiveCharacterTextSplitter} from "@lanchain/textsplitters";
import { MistralAIEmbeddings } from '@langchain/mistralai';
import dotenv from 'dotenv';
import { Pinecone } from '@pinecone-database/pinecone';
import fs from 'fs';

dotenv.config();

const pc = new Pinecone({apiKey: process.env.PINECONE_API_KEY});
const index = pc.index("cohort-2-rag")

let dataBuffer = fs.readFileSync('./story.pdf');
const parser = new PDFParse({
    data: dataBuffer
})
const data = await parser.getText()

const embeddings = new MistralAIEmbeddings({
    apiKey: process.env.MISTRAL_API_KEY,
    model:"mistral-embed"
})

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize:500,
    chunkOverlap:0,
})

const chunks = await splitter.splitText(Data.text)
const docs = await Promise.all(chunks.map(async (chunk)=>{
    const embeddings = await embeddings.embedQuery(chunk)
    return {
        text: chunk,
        embedding
    }
}))

const result = await index.upsert({
    records: docs.map((doc, i)=({
        id:`doc-${i}`,
        values: doc.embedding,
        metadata:{
            text:doc.text
        }
    }))
})

console.log(object)

// const queryEmbedding = await embeddings.embedQuery("how was the internship experience?");

// console.log(queryEmbedding)

// const result = await index.query({
//     vector: queryEmbedding,
//     topK:2,
//     includeMetadata: true
// })
// console.log(JSON.stringify(result))