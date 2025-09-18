// Definition for singly-linked list.
var ListNode = /** @class */ (function () {
    function ListNode(val, next) {
        this.val = val === undefined ? 0 : val;
        this.next = next === undefined ? null : next;
    }
    return ListNode;
}());
function insertNewNode(head, newVal) {
    if (!head)
        return new ListNode(newVal);
    var current = head;
    while (current.next !== null) {
        current = current.next;
    }
    current.next = new ListNode(newVal);
    return head;
}
function deleteDuplicateNode(head, valToDelete) {
    if (!head)
        return head;
    var current = head;
    while (current.next !== null && current.next.val !== valToDelete) {
        current = current.next;
    }
    if (current.next) {
        if (current.next.val === valToDelete) {
            current.next = null;
        }
    }
    return head;
}
function deleteDuplicates(head) {
    if (!head)
        return head;
    if (!head.next)
        return head;
    var current = head;
    var set = new Set();
    var newHead = null;
    while (current !== null) {
        if (!set.has(current.val)) {
            newHead = insertNewNode(newHead, current.val);
        }
        else {
            newHead = deleteDuplicateNode(newHead, current.val);
        }
        set.add(current.val);
        current = current.next;
    }
    return newHead;
}
var head = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(3, new ListNode(4, new ListNode(4, new ListNode(5)))))));
head = deleteDuplicates(head);
console.log(head);
