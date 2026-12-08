/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} val
 * @return {TreeNode}
 */
var searchBST = function (root, val) {
  let current = this.root;
  while (current !== null) {
    if (value === current.value) {
      return true;
    }
    if (value < current.value) {
      current = current.left;
    } else {
      current = current.right;
    }
  }
  return false;
};
