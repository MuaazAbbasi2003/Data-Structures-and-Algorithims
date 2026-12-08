class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}
class BST {
  constructor(root = null) {
    this.root = root;
  }

  insert(value) {
    const newNode = new Node(value);

    if (this.root === null) {
      this.root = newNode;
      return;
    }

    let current = this.root;

    while (true) {
      if (value === current.value) return;

      if (value < current.value) {
        if (current.left === null) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }
  // search(value) {
  //   let current = this.root;
  //   while (current !== null) {
  //     if (value === current.value) {
  //       return true;
  //     }
  //     if (value < current.value) {
  //       current = current.left;
  //     } else {
  //       current = current.right;
  //     }
  //   }
  //   return false;
  // }
  recursiveSearch(value, node = this.root) {
    if (node === null) return false;
    if (value === node.value) return true;
    return value < node.value
      ? this.recursiveSearch(value, node.left)
      : this.recursiveSearch(value, node.right);
  }
}

const tree = new BST();
