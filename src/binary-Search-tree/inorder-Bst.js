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

  inorder(node = this.root, res = []) {
    if (node === null) return [];
    res.push(node.value);
    this.inorder(node.left, res);

    this.inorder(node.right, res);

    return res;
  }
  preorder(node = this.root, res = []) {
    if (node === null) return [];
    res.push(node.value);
    this.preorder(node.left, res);
    this.preorder(node.right, res);

    return res;
  }
  postorder(node = this.root, res = []) {
    if (node === null) return [];

    this.postorder(node.left, res);

    this.postorder(node.right, res);
    res.push(node.value);

    return res;
  }
  max(node = this.root) {
    if (node === null) return null;
    while (node.right !== null) {
      node = node.right;
    }
    return node;
  }
  min(node = this.root) {
    if (node === null) return null;
    while (node.left !== null) {
      node = node.left;
    }
    return node;
  }
  delete(value, current = this.root) {
    if (current === null) return null;
    if (
      value === current.value &&
      current.left === null &&
      current.right === null
    ) {
      return null;
    } else if (
      value === current.value &&
      current.left !== null &&
      current.right === null
    ) {
      return current.left;
    } else if (
      value === current.value &&
      current.left === null &&
      current.right !== null
    ) {
      return current.right;
    }
    if (value < current.value) {
      current.left = this.delete(value, current.left);
    } else if (value > current.value) {
      current.right = this.delete(value, current.right);
    }

    return current;
  }
}

const tree = new BST();
