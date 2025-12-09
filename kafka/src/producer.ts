import kafka from "./client";

type produceProp={
    topic:string,
    message:string
}

const producer = kafka.producer()
export default async function produce(topic:string, message:string){
    await producer.connect();
    await producer.send({
        topic,
        messages:[{value: JSON.stringify(message)}]
    })

}