"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.initConflictingFunctions = initConflictingFunctions;
exports.renameConflictingFunctions = renameConflictingFunctions;
exports.renameConflictingFunctionsBeforeLoopWrap = renameConflictingFunctionsBeforeLoopWrap;
exports.renameConflictingFunctionsInDoExpression = renameConflictingFunctionsInDoExpression;
var _core = require("@babel/core");
const compoundStatementTypes = new Set(["BlockStatement", "DoWhileStatement", "ForInStatement", "ForOfStatement", "ForStatement", "IfStatement", "LabeledStatement", "SwitchStatement", "TryStatement", "WhileStatement", "WithStatement"]);
function isCompoundStatement(statement) {
  return compoundStatementTypes.has(statement.type);
}
function collectHoistedBindings(path, state) {
  const {
    scope
  } = path;
  if (scope == null) {
    state.missingScope = true;
    return;
  }
  if (scope.block !== path.node || scope === state.scope) return;
  for (const name of Object.keys(scope.bindings)) {
    const binding = scope.bindings[name];
    if (binding.kind === "hoisted") {
      state.functions.push({
        scope,
        name,
        id: binding.identifier
      });
    }
  }
}
function visitBlock(path, state) {
  collectHoistedBindings(path, state);
  if (!path.node.body.some(isCompoundStatement)) path.skip();
}
const statementsVisitor = {
  BlockStatement: visitBlock,
  StaticBlock: visitBlock,
  SwitchStatement(path, state) {
    collectHoistedBindings(path, state);
    path.skipKey("discriminant");
  },
  SwitchCase(path) {
    if (!path.node.consequent.some(isCompoundStatement)) path.skip();else path.skipKey("test");
  },
  CatchClause(path, state) {
    collectHoistedBindings(path, state);
    path.skipKey("param");
  },
  "IfStatement|WhileStatement|DoWhileStatement"(path) {
    path.skipKey("test");
  },
  ForStatement(path) {
    path.skipKey("test");
    path.skipKey("update");
  },
  "ForInStatement|ForOfStatement"(path) {
    path.skipKey("right");
  },
  LabeledStatement(path) {
    path.skipKey("label");
  }
};
const nestedFunctionsVisitorsCache = new WeakMap();
function getNestedFunctionsVisitors(types) {
  let visitors = nestedFunctionsVisitorsCache.get(types);
  if (visitors === undefined) {
    const skippedTypes = [...types.FLIPPED_ALIAS_KEYS.Expression, ...types.FLIPPED_ALIAS_KEYS.Statement].filter(type => !compoundStatementTypes.has(type));
    const visitor = Object.assign({}, statementsVisitor, {
      [skippedTypes.join("|")](path) {
        path.skip();
      }
    });
    visitors = {
      unscoped: Object.assign({}, visitor, {
        noScope: true
      }),
      scoped: visitor
    };
    nestedFunctionsVisitorsCache.set(types, visitors);
  }
  return visitors;
}
function collectNestedFunctions(path, scope, visitors) {
  const state = {
    scope,
    functions: [],
    missingScope: false
  };
  path.traverse(visitors.unscoped, state);
  if (state.missingScope) {
    state.functions = [];
    path.traverse(visitors.scoped, state);
  }
  return state.functions;
}
function declaresLetConst(scope, name) {
  const binding = scope.getOwnBinding(name);
  return ((binding == null ? void 0 : binding.kind) === "let" || (binding == null ? void 0 : binding.kind) === "const") && binding.path.isVariableDeclarator() && !binding.path.parent.declare;
}
function getHoistedBinding(scope, name) {
  const binding = scope.getOwnBinding(name);
  return (binding == null ? void 0 : binding.kind) === "hoisted" && binding.identifier.name === name ? binding : undefined;
}
function renameFunction(scope, name) {
  if (getHoistedBinding(scope, name)) scope.rename(name);
}
function isFunctionOrProgramScope(scope) {
  return scope.path.isFunctionParent() || scope.path.isProgram();
}
function hasEnclosingBlockScoped(name, scope, converted) {
  for (; scope; scope = scope.parent) {
    var _converted$get;
    if (declaresLetConst(scope, name) || (_converted$get = converted.get(scope.block)) != null && _converted$get.has(name)) {
      return true;
    }
    if (isFunctionOrProgramScope(scope)) return false;
  }
  return false;
}
function hasNestedBlocks(root) {
  let statements;
  if (root.type === "Program") {
    statements = root.body;
  } else if (_core.types.isFunction(root)) {
    if (root.body.type !== "BlockStatement") return false;
    statements = root.body.body;
  } else if (root.type === "BlockStatement") {
    statements = root.body;
  } else {
    return true;
  }
  return statements.some(isCompoundStatement);
}
function addNestedFunctions(nestedFunctions, functions) {
  for (const fn of functions) {
    const list = nestedFunctions.get(fn.name);
    if (list === undefined) nestedFunctions.set(fn.name, [fn]);else list.push(fn);
  }
}
function getNestedFunctions({
  roots,
  visitors
}, path) {
  let nestedFunctions = roots.get(path.node);
  if (nestedFunctions === undefined) {
    nestedFunctions = new Map();
    if (hasNestedBlocks(path.node)) {
      const body = path.isFunction() ? path.get("body") : path;
      addNestedFunctions(nestedFunctions, collectNestedFunctions(body, path.scope, visitors));
    }
    roots.set(path.node, nestedFunctions);
  }
  return nestedFunctions;
}
function isInParent(path, parent) {
  const {
    node,
    listKey,
    key
  } = path;
  if (listKey == null) {
    return parent.node[key] === node;
  }
  const list = parent.node[listKey];
  return list === path.container && list[key] === node;
}
function locateFunction(fnScope, name, scope) {
  const binding = getHoistedBinding(fnScope, name);
  if (binding === undefined) return 2;
  let inFunctionScope = false;
  for (let path = binding.path;;) {
    if (path.node === fnScope.block) {
      inFunctionScope = true;
    } else if (inFunctionScope) {
      if (path.node === scope.block) return 0;
      if (path.isExpression() || path.isDeclaration()) return 1;
    }
    const parent = path.parentPath;
    if (parent == null) {
      return inFunctionScope ? 1 : 2;
    }
    if (!isInParent(path, parent)) return 2;
    path = parent;
  }
}
function getStatementsRoot(path) {
  return path.find(p => !p.parentPath || p.isProgram() || p.isExpression() || p.isDeclaration());
}
function initConflictingFunctions(state, types) {
  const data = {
    roots: new Map(),
    converted: new Map(),
    visitors: getNestedFunctionsVisitors(types)
  };
  state.set("conflictingFunctions", data);
}
function getState(state) {
  return state.get("conflictingFunctions");
}
function renameConflictingFunctionsBeforeLoopWrap(loop, state) {
  const {
    converted,
    visitors
  } = getState(state);
  const {
    body
  } = loop.node;
  const outerScope = loop.parentPath.scope;
  for (const fn of collectNestedFunctions(loop, loop.scope, visitors)) {
    if (fn.scope.block !== body && hasEnclosingBlockScoped(fn.name, outerScope, converted)) {
      renameFunction(fn.scope, fn.name);
    }
  }
}
const movedStatementsVisitor = {
  FunctionParent(path) {
    path.skip();
  },
  "ReturnStatement|Loop|SwitchStatement|LabeledStatement"(path, state) {
    state.moved = true;
    path.stop();
  }
};
function renameConflictingFunctionsInDoExpression(path, state) {
  const movedState = {
    moved: false
  };
  path.traverse(movedStatementsVisitor, movedState);
  if (!movedState.moved) return;
  const {
    roots,
    converted,
    visitors
  } = getState(state);
  const functions = collectNestedFunctions(path, path.scope, visitors);
  for (const fn of functions) {
    if (hasEnclosingBlockScoped(fn.name, fn.scope.parent, converted)) {
      renameFunction(fn.scope, fn.name);
    }
  }
  const walked = new Set();
  for (let scope = path.scope; scope; scope = scope.parent) {
    for (const node of [scope.block, getStatementsRoot(scope.path).node]) {
      const nestedFunctions = roots.get(node);
      if (nestedFunctions !== undefined && !walked.has(nestedFunctions)) {
        walked.add(nestedFunctions);
        addNestedFunctions(nestedFunctions, functions);
      }
    }
    if (isFunctionOrProgramScope(scope)) break;
  }
}
const conflictingFunctionsVisitor = {
  Scope(path, {
    names
  }) {
    for (const name of names) renameFunction(path.scope, name);
  },
  "Expression|Declaration"(path) {
    path.skip();
  }
};
function renameConflictingFunctions(scope, names, state) {
  const root = getStatementsRoot(scope.path);
  const data = getState(state);
  const {
    converted
  } = data;
  let convertedNames = converted.get(scope.block);
  if (convertedNames === undefined) {
    convertedNames = new Set();
    converted.set(scope.block, convertedNames);
  }
  for (const name of names) convertedNames.add(name);
  let nestedFunctions = getNestedFunctions(data, root);
  if (scope.path !== root && names.some(name => nestedFunctions.has(name))) {
    nestedFunctions = getNestedFunctions(data, scope.path);
  }
  const moved = [];
  for (const name of names) {
    var _nestedFunctions$get;
    const functions = (_nestedFunctions$get = nestedFunctions.get(name)) == null ? void 0 : _nestedFunctions$get.filter(fn => fn.id.name === name);
    if (functions === undefined) continue;
    const locations = functions.map(fn => locateFunction(fn.scope, name, scope));
    if (locations.includes(2)) {
      moved.push(name);
      continue;
    }
    const outside = functions.filter((fn, i) => {
      if (locations[i] === 1) return true;
      fn.scope.rename(name);
      return false;
    });
    if (outside.length > 0) nestedFunctions.set(name, outside);else nestedFunctions.delete(name);
  }
  if (moved.length > 0) {
    scope.path.traverse(conflictingFunctionsVisitor, {
      names: moved
    });
  }
}

//# sourceMappingURL=conflicting-functions.js.map
