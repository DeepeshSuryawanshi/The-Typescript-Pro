import Queue from "./queu";
// intor of queu in TS

const q = new Queue<number>;
// testing the Queu

q.enqueue(10)
q.enqueue(20)
q.enqueue(30)
console.log(q.display())