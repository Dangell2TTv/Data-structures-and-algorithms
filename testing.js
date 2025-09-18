class ListNode {
    constructor(val, next)
    {
        this.val = val !== undefined ? val : 0;
        this.next = next !== undefined ? next: null;
    }
}

const testing = () => 
{
    const myList = new ListNode(1,  new ListNode(2));
    myList.next.next = new ListNode(3);
    myList.next.next.next =  new ListNode(4);

    let current = myList;
    while(current.next !== null){
        current = current.next;
    }
    console.log('current', current);
    console.log('myList', myList);
}

console.log(testing());