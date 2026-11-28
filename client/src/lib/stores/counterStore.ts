import {makeAutoObservable} from 'mobx'

export default class CounterStore{
    title= 'Counter store';
    count= 0;
    events: string[] = [
        `Initial count is ${this.count}`
    ]

    constructor(){
        makeAutoObservable(this)
    }

    increament = (amount=1)=>{
        this.count+=amount
        this.events.push(`Increamented by ${amount}- count is now ${this.count}`)
    }
    decreament = (amount=1)=>{
        this.count-=amount
        this.events.push(`decreamented by ${amount}- count is now ${this.count}`)

    }
    get eventCount(){
        return this.events.length;
    }
}