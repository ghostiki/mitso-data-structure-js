/**
 * Removes every node whose value equals k and returns the new head.
 */
export default function removeKFromList(head, k) {
  while (head !== null && head.value === k) {
    head = head.next;
  }

  let node = head;
  while (node !== null && node.next !== null) {
    if (node.next.value === k) {
      node.next = node.next.next;
    } else {
      node = node.next;
    }
  }
  return head;
}
