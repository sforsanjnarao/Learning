import {Kafka} from 'kafkajs'

const kafka =new Kafka({
    brokers:["localhost:29092"],
    clientId:"my-app"
})
export default kafka