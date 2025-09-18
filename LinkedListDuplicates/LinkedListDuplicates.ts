// Definition for singly-linked list.
class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function insertNewNode(head: ListNode | null, newVal: number) {
  if (!head) return new ListNode(newVal);

  let current = head;
  while (current.next !== null) {
    current = current.next;
  }
  current.next = new ListNode(newVal);
  return head;
}

function deleteDuplicateNode(head: ListNode | null, valToDelete: number) {
  if (!head) return head;

  let current = head;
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

function deleteDuplicates(head: ListNode | null): ListNode | null {
  if (!head) return head;
  if (!head.next) return head;

  let current = head;
  const set = new Set();

  let newHead: ListNode | null = null;
  while (current !== null) {
    if (!set.has(current.val)) {
      newHead = insertNewNode(newHead, current.val);
    } else {
      newHead = deleteDuplicateNode(newHead, current.val);
    }
    set.add(current.val);
    current = current.next;
  }

  return newHead;
}

let head: ListNode | null = new ListNode(1,new ListNode(2, new ListNode(3, new ListNode(3, new ListNode(4, new ListNode(4, new ListNode(5)))))));
head = deleteDuplicates(head);
console.log(head);
