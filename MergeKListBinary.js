class ListNode {
    constructor(val, next)
    {
        this.val = val !== undefined ? val : 0;
        this.next = next !== undefined ? next: null;
    }
}


function mergeTwoList(node1, node2)
{
    if(!node1) return node2;
    if(!node2) return node1;
    if(node1.val < node2.val)
    {
        node1.next = mergeTwoList(node1.next, node2);
        return node1;
    }
    else
    {
        node2.next = mergeTwoList(node1, node2.next);
        return node2;
    }
}

function binaryMerge(lists, left, right)
{
    if(left === right) return lists[left];
    const mid = Math.floor(left + (right - left) / 2);
    const node1 = binaryMerge(lists, left, mid);
    const node2 = binaryMerge(lists, mid + 1, right);
    return mergeTwoList(node1, node2);
}

function mergeKLists(lists) {
    lists = lists.filter(element => element !== null);
    if(lists.length === 0) return null;

    return binaryMerge(lists, 0, lists.length - 1);
};

const list1 = new ListNode(1, new ListNode(4, new ListNode(5)));
const list2 = new ListNode(1, new ListNode(3, new ListNode(4)));
const list3 = new ListNode(2, new ListNode(6));

console.log(mergeKLists([list1,list2,list3]));
