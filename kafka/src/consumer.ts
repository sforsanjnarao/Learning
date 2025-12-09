import kafka from "./client";

const consumer=kafka.consumer({groupId:'my-group'})
export async function startConsumer() {
    await consumer.connect()
    await consumer.subscribe({topic: "user-event", fromBeginning:false})
    await consumer.run({
        eachMessage: async({message})=>{
            const value=message.value?.toString()
            console.log("received:", JSON.parse(value!))
        }
    })
}