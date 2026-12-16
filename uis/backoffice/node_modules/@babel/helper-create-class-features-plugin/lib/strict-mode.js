"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.needsStrictFunction = needsStrictFunction;
exports.wrapInStrictFunction = wrapInStrictFunction;
var _core = require("@babel/core");
var _helperAnnotateAsPure = require("@babel/helper-annotate-as-pure");
function hasUseStrict(fn) {
  return _core.types.isBlockStatement(fn.body) && fn.body.directives.some(d => d.value.value === "use strict");
}
function assignsDeclaredVariables(target, scope) {
  switch (target.type) {
    case "VariableDeclaration":
      return true;
    case "Identifier":
      {
        const binding = scope.getBinding(target.name);
        return !!binding && binding.kind !== "local";
      }
    case "MemberExpression":
      return _core.types.isPrivateName(target.property);
    case "ArrayPattern":
      return target.elements.every(element => !element || assignsDeclaredVariables(element, scope));
    case "ObjectPattern":
      return target.properties.every(property => assignsDeclaredVariables(property.type === "RestElement" ? property.argument : property.value, scope));
    case "AssignmentPattern":
      return assignsDeclaredVariables(target.left, scope);
    case "RestElement":
      return assignsDeclaredVariables(target.argument, scope);
    default:
      return false;
  }
}
function checkStrictMode(path) {
  const {
    node
  } = path;
  switch (node.type) {
    case "ClassDeclaration":
    case "ClassExpression":
      return "skip";
    case "FunctionDeclaration":
    case "FunctionExpression":
      return hasUseStrict(node) ? "skip" : true;
    case "ObjectMethod":
      if (!hasUseStrict(node)) return true;
      return node.computed && dependsOnStrictMode(path.get("key")) ? true : "skip";
    case "ArrowFunctionExpression":
      return hasUseStrict(node) ? "skip" : false;
    case "AssignmentExpression":
    case "UpdateExpression":
    case "ForInStatement":
    case "ForOfStatement":
      {
        const target = node.type === "UpdateExpression" ? node.argument : node.left;
        return !assignsDeclaredVariables(target, path.scope);
      }
    case "UnaryExpression":
      return node.operator === "delete";
    case "CallExpression":
      return _core.types.isIdentifier(node.callee, {
        name: "eval"
      });
    default:
      return false;
  }
}
function dependsOnStrictMode(path) {
  const result = checkStrictMode(path);
  if (result !== false) return result === true;
  let depends = false;
  path.traverse({
    enter(path) {
      const result = checkStrictMode(path);
      if (result === true) {
        depends = true;
        path.stop();
      } else if (result === "skip") {
        path.skip();
      }
    }
  });
  return depends;
}
function usesEnclosingFunction(node, inArrow = false) {
  return _core.types.traverseFast(node, node => {
    if (_core.types.isFunction(node)) {
      if (_core.types.isMethod(node) && node.computed && usesEnclosingFunction(node.key, inArrow) || _core.types.isArrowFunctionExpression(node) && [...node.params, node.body].some(node => usesEnclosingFunction(node, true))) {
        return _core.types.traverseFast.stop;
      }
      return _core.types.traverseFast.skip;
    }
    if (_core.types.isSuper(node) || !inArrow && (_core.types.isYieldExpression(node) || _core.types.isAwaitExpression(node))) {
      return _core.types.traverseFast.stop;
    }
  });
}
function needsStrictFunction(path, elements) {
  if (path.isInStrictMode()) return false;
  const {
    superClass
  } = path.node;
  if (superClass && usesEnclosingFunction(superClass)) return false;
  let needed = false;
  for (const element of elements) {
    const {
      node
    } = element;
    if ("computed" in node && node.computed) {
      if (usesEnclosingFunction(node.key)) return false;
      needed || (needed = dependsOnStrictMode(element.get("key")));
    }
    if (element.isClassPrivateMethod()) {
      needed || (needed = !hasUseStrict(element.node));
    } else if (element.isStaticBlock()) {
      needed || (needed = dependsOnStrictMode(element));
    } else if ((element.isClassProperty() || element.isClassPrivateProperty()) && element.node.static && element.node.value) {
      needed || (needed = dependsOnStrictMode(element.get("value")));
    }
  }
  return needed;
}
function wrapInStrictFunction(path, pure) {
  const {
    node
  } = path;
  const id = path.isClassDeclaration() ? node.id : null;
  const binding = id && path.parentPath.scope.getBinding(id.name);
  if (id) node.id = _core.types.cloneNode(id);
  const body = _core.types.blockStatement(id ? [node, _core.types.returnStatement(_core.types.cloneNode(id))] : [_core.types.returnStatement(node)], [_core.types.directive(_core.types.directiveLiteral("use strict"))]);
  const call = _core.types.callExpression(_core.types.arrowFunctionExpression([], body), []);
  if (pure) (0, _helperAnnotateAsPure.default)(call);
  if (id) {
    const [wrapper] = path.replaceWith(_core.types.variableDeclaration("let", [_core.types.variableDeclarator(id, call)]));
    if (binding) binding.path = wrapper.get("declarations.0");
    return wrapper.get("declarations.0.init.callee.body.body.0");
  }
  const [wrapper] = path.replaceWith(call);
  return wrapper.get("callee.body.body.0.argument");
}

//# sourceMappingURL=strict-mode.js.map
