class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

function deleteDeepest(root, dNode) {
    let queue = [];
    queue.push(root);

    while (queue.length !== 0) {
        let curr = queue.shift();

        if (curr === dNode) {
            curr = null;
            return;
        }

        if (curr.right) {
            if (curr.right === dNode) {
                curr.right = null;
                return;
            } else {
                queue.push(curr.right);
            }
        }

        if (curr.left) {
            if (curr.left === dNode) {
                curr.left = null;
                return;
            } else {
                queue.push(curr.left);
            }
        }
    }
}

function deletion(root, key) {
    if (root === null) return null;

    if (root.left === null && root.right === null) {
        if (root.data === key) return null;
        else return root;
    }

    let queue = [];
    queue.push(root);

    let keyNode = null;
    let curr = null;

    while (queue.length !== 0) {
        curr = queue.shift();

        if (curr.data === key) keyNode = curr;

        if (curr.left) queue.push(curr.left);
        if (curr.right) queue.push(curr.right);
    }

    if (keyNode !== null) {
        let x = curr.data;
        keyNode.data = x;
        deleteDeepest(root, curr);
    }

    return root;
}

function inorder(curr) {
    if (curr === null) return;

    inorder(curr.left);
    console.log(curr.data + " ");
    inorder(curr.right);
}

let root = new Node(10);
root.left = new Node(11);
root.right = new Node(9);
root.left.left = new Node(7);
root.left.right = new Node(12);
root.right.left = new Node(15);
root.right.right = new Node(8);

let key = 11;
root = deletion(root, key);

inorder(root);