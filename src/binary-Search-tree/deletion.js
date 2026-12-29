function deleteNode(root, key) {
  // Base case: Node not found
  if (root === null) {
    return null;
  }

  // Search in left subtree
  if (key < root.value) {
    root.left = deleteNode(root.left, key);
  }

  // Search in right subtree
  else if (key > root.value) {
    root.right = deleteNode(root.right, key);
  }

  // Node found
  else {
    // CASE 1: No child (leaf node)
    if (root.left === null && root.right === null) {
      return null;
    }

    // CASE 2: Only right child
    else if (root.left === null) {
      return root.right;
    }

    // CASE 2: Only left child
    else if (root.right === null) {
      return root.left;
    }

    // CASE 3: Two children
    else {
      // Find inorder successor
      let successor = root.right;

      while (successor.left !== null) {
        successor = successor.left;
      }

      // Replace current node's value
      root.value = successor.value;

      // Delete the original successor
      root.right = deleteNode(root.right, successor.value);
    }
  }

  return root;
}

// Create BST
let root = new Node(50);

root.left = new Node(30);
root.right = new Node(70);

root.left.left = new Node(20);
root.left.right = new Node(40);

root.right.left = new Node(60);
root.right.right = new Node(80);

// Delete node 50
root = deleteNode(root, 50);
