
import { HumanMessage } from "@langchain/core/messages";
import { StateSchema,ReducedValue, MessagesValue, StateGraph, START, END } from "@langchain/langgraph";
import type { GraphNode } from "@langchain/langgraph"; 
import {z} from "zod";
import { mistralModel, cohereModel } from "./models.service.js"; 


const State = new StateSchema({
  messages: MessagesValue,
  solution_1: new ReducedValue(z.string().default(""),{
    reducer:(current, next) =>{
        return next
    },
  }),
  solution_2: new ReducedValue(z.string().default(""),{
    reducer:(current, next) =>{
        return next
    },
  }),
  judge_recommendetion: new ReducedValue(
    z.object({
      solution_1_score: z.number(), 
      solution_2_score: z.number(),
    }).default({
       solution_1_score: 0, 
       solution_2_score: 0, 
      }),
      {
         reducer: (current, next) =>{
          return next
         }
      }
  ),
});

const solutionNode:GraphNode<typeof State> = (state)=>{
  const [mistral_solution, cohere_solution] = await Promise.all([
    mistralModel.invoke(state.messages[0].text),
    cohereModel.invoke(state.messages[0].text)
  ])
  return {
    solution_1:mistral_solution.text,
    solution_2:cohere_solution.text
  };

}
const graph = new StateGraph(State)
.addNode("solution", solutionNode)
.addEdge(START, "solution")
.addEdge("solution" ,END)
.compile();


export default async function(userMessage:string){
  const result = await graph.invoke({
    messages:[
      new HumanMessage(userMessage)
    ]
  })
  return result.messages
}































































// import { StateSchema, MessagesValue,  StateGraph, START, END } from "@langchain/langgraph";

// type JUDGEMENT ={
//     winner:"solution_1" | "solution_2"
//     solution_1_score: number;
//     solution_2_score: number;
// }

// type AIBATLESTATE = ({
//     messages: typeof MessagesValue;
//     solution_1: string;
//     solution_2:string;
//     judgement: JUDGEMENT;

// }
// )

// const state:AIBATLESTATE ={
//     messages:  MessagesValue,
//     solution_1: "",
//     solution_2:"",
//     judgement:{
//         winner:"solution_1" ,
//         solution_1_score: 0,
//         solution_2_score: 0,
//     }
// }
