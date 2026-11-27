class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(array) {
    this.root = this.buildTree(array);
  }

  buildTree(array) {
    const sortedArray = [...new Set(array)].sort((a, b) => a - b);
  }

  buildTree(array) {
    const sortedArray = [...new Set(array)].sort((a, b) => a - b);

    const build = (start, end) => {
      if (start > end) return null;

      const mid = Math.floor((start + end) / 2);

      const node = new Node(sortedArray[mid]);

      node.left = build(start, mid - 1);
      node.right = build(mid + 1, end);

      return node;
    };

    return build(0, sortedArray.length - 1);
  }

  insert(value) {
    const insertNode = (root) => {
      if (root === null) {
        return new Node(value);
      }

      if (value < root.data) {
        root.left = insertNode(root.left);
      } else if (value > root.data) {
        root.right = insertNode(root.right);
      }

      return root;
    };

    this.root = insertNode(this.root);
  }

  deleteItem(value) {
    const deleteNode = (root, value) => {
      if (root === null) return null;

      if (value < root.data) {
        root.left = deleteNode(root.left, value);
      } else if (value > root.data) {
        root.right = deleteNode(root.right, value);
      } else {
        // Caso 1: no tiene hijos
        if (root.left === null && root.right === null) {
          return null;
        }

        // Caso 2: tiene un solo hijo
        if (root.left === null) {
          return root.right;
        }

        if (root.right === null) {
          return root.left;
        }

        // Caso 3: tiene dos hijos
        let successor = root.right;

        while (successor.left !== null) {
          successor = successor.left;
        }

        root.data = successor.data;
        root.right = deleteNode(root.right, successor.data);
      }

      return root;
    };

    this.root = deleteNode(this.root, value);
  }

  find(value) {
    let current = this.root;

    while (current !== null) {
      if (value === current.data) return current;

      if (value < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return null;
  }

  includes(value) {
    return this.find(value) !== null;
  }

  levelOrder(callback) {
    if (typeof callback !== 'function') {
      throw new Error('A callback function is required');
    }

    const queue = [this.root];

    while (queue.length > 0) {
      const current = queue.shift();

      if (current === null) continue;

      callback(current);
      queue.push(current.left);
      queue.push(current.right);
    }
  }

  inOrder(callback) {
    if (typeof callback !== 'function') {
      throw new Error('A callback function is required');
    }

    const traverse = (node) => {
      if (node === null) return;

      traverse(node.left);
      callback(node);
      traverse(node.right);
    };

    traverse(this.root);
  }

  preOrder(callback) {
    if (typeof callback !== 'function') {
      throw new Error('A callback function is required');
    }

    const traverse = (node) => {
      if (node === null) return;

      callback(node);
      traverse(node.left);
      traverse(node.right);
    };

    traverse(this.root);
  }

  postOrder(callback) {
    if (typeof callback !== 'function') {
      throw new Error('A callback function is required');
    }

    const traverse = (node) => {
      if (node === null) return;

      traverse(node.left);
      traverse(node.right);
      callback(node);
    };

    traverse(this.root);
  }

  height(value) {
    const node = this.find(value);
    if (node === null) return null;

    const calculateHeight = (current) => {
      if (current === null) return -1;

      return (
        1 +
        Math.max(calculateHeight(current.left), calculateHeight(current.right))
      );
    };

    return calculateHeight(node);
  }

  depth(value) {
    let current = this.root;
    let depth = 0;

    while (current !== null) {
      if (current.data === value) return depth;

      if (value < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }

      depth++;
    }

    return null;
  }

  isBalanced() {
    const check = (node) => {
      if (node === null) return 0;

      const leftHeight = check(node.left);
      if (leftHeight === -1) return -1;

      const rightHeight = check(node.right);
      if (rightHeight === -1) return -1;

      if (Math.abs(leftHeight - rightHeight) > 1) {
        return -1;
      }

      return 1 + Math.max(leftHeight, rightHeight);
    };

    return check(this.root) !== -1;
  }

  rebalance() {
    const values = [];

    this.inOrder((node) => {
      values.push(node.data);
    });

    this.root = this.buildTree(values);
  }

  prettyPrint(node = this.root, prefix = '', isLeft = true) {
    if (node === null) return;

    if (node.right !== null) {
      this.prettyPrint(
        node.right,
        `${prefix}${isLeft ? '│   ' : '    '}`,
        false,
      );
    }

    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);

    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
  }
}

const prettyTree = new Tree([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);

console.log('ÁRBOL INICIAL:');
prettyTree.prettyPrint();

console.log('¿Está equilibrado?', prettyTree.isBalanced());

console.log('IN ORDER:');
prettyTree.inOrder((node) => console.log(node.data));

console.log('PRE ORDER:');
prettyTree.preOrder((node) => console.log(node.data));

console.log('POST ORDER:');
prettyTree.postOrder((node) => console.log(node.data));

console.log('LEVEL ORDER:');
prettyTree.levelOrder((node) => console.log(node.data));

console.log('Altura del nodo 5:', prettyTree.height(5));
console.log('Profundidad del nodo 5:', prettyTree.depth(5));

console.log('¿Existe el 7?', prettyTree.includes(7));
console.log('Buscar 10:', prettyTree.find(10));

prettyTree.insert(100);
prettyTree.insert(120);
prettyTree.insert(140);

console.log('¿Está equilibrado después de insertar?', prettyTree.isBalanced());

prettyTree.rebalance();

console.log('ÁRBOL REEQUILIBRADO:');
prettyTree.prettyPrint();

console.log('¿Está equilibrado ahora?', prettyTree.isBalanced());
