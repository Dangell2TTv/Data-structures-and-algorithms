class ListNode {
    constructor(val, next)
    {
        this.val = val !== undefined ? val : 0;
        this.next = next !== undefined ? next: null;
    }
}

/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

function mergeKLists(lists) {
    let myList = null;

    while(lists.length > 0)
    {
        // Search the lowest first element of each one list
        let lowest = lists[0];
        for(const list of lists)
        {
            if(list.val < lowest.val)
            {
                lowest = list;
            }
        }

        // Add the lowest to the new List
        if(myList === null)
        {
            myList = new ListNode(lowest.val);
        }
        else
        {
            let current = myList;
            while(current.next !== null)
            {
                current = current.next;
            }
            current.next = new ListNode(lowest.val);
        }
        
        // Delete the node from the original list
        let counter = 0;
        for(let list of lists)
        {
            if(list.val === lowest.val) break;
            counter++;
        }
        lists[counter] = lists[counter].next;  
        let index = lists.findIndex(element => element === null);
        if(index !== -1)
        {
            lists.splice(index, 1);
        }
    }
    return myList;
};

const list1 = new ListNode(1, new ListNode(4, new ListNode(5)));
const list2 = new ListNode(1, new ListNode(3, new ListNode(4)));
const list3 = new ListNode(2, new ListNode(6));

console.log(mergeKLists([list1,list2,list3]));