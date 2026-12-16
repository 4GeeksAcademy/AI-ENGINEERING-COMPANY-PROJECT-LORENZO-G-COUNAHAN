"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.inlineIntoStrictFunction = inlineIntoStrictFunction;
var _core = require("@babel/core");
function hasUseStrict(fn) {
  return _core.types.isBlockStatement(fn.body) && fn.body.directives.some(d => d.value.value === "use strict");
}
function referencesNames(node, names) {
  return _core.types.traverseFast(node, node => _core.types.isIdentifier(node) && names.has(node.name) ? _core.types.traverseFast.stop : undefined);
}
function inlineIntoStrictFunction(path) {
  var _construct$id;
  const closure = path.node.callee;
  if (!_core.types.isArrowFunctionExpression(closure) || !_core.types.isBlockStatement(closure.body) || closure.body.directives.length > 0) {
    return false;
  }
  const declarator = path.parentPath;
  if (!declarator.isVariableDeclarator()) return false;
  const {
    id
  } = declarator.node;
  const declaration = declarator.parentPath;
  const block = declaration.parentPath;
  const fn = block.parentPath;
  if (!_core.types.isIdentifier(id) || declaration.node.kind !== "var" && declaration.node.kind !== "let" || declaration.node.declarations.length !== 1 || !block.isBlockStatement() || !(fn != null && fn.isArrowFunctionExpression() || fn != null && fn.isFunctionExpression()) || !hasUseStrict(fn.node) || !fn.parentPath.isCallExpression({
    callee: fn.node
  }) || fn.parentPath.node.arguments.length > 0) {
    return false;
  }
  const last = block.node.body[block.node.body.length - 1];
  if (!_core.types.isReturnStatement(last) || !_core.types.isIdentifier(last.argument, {
    name: id.name
  })) {
    return false;
  }
  const [construct] = closure.body.body;
  if (!_core.types.isFunctionDeclaration(construct) || ((_construct$id = construct.id) == null ? void 0 : _construct$id.name) !== id.name) {
    return false;
  }
  const binding = fn.scope.getOwnBinding(id.name);
  if (!binding || binding.constantViolations.length > 0) return false;
  const names = new Set([id.name, "eval"]);
  for (const statement of block.node.body) {
    if (_core.types.isFunctionDeclaration(statement)) names.add(statement.id.name);
  }
  if ([...block.node.body.slice(0, declaration.key), ...path.node.arguments].some(node => referencesNames(node, names))) {
    return false;
  }
  const statements = closure.params.map((param, i) => _core.types.variableDeclaration("var", [_core.types.variableDeclarator(param, path.node.arguments[i])]));
  const body = closure.body.body;
  const {
    argument
  } = body.pop();
  statements.push(...body);
  if (!_core.types.isIdentifier(argument, {
    name: id.name
  })) {
    statements.push(_core.types.expressionStatement(argument));
  }
  fn.scope.removeOwnBinding(id.name);
  for (const statement of declaration.replaceWithMultiple(statements)) {
    if (statement.isDeclaration()) fn.scope.registerDeclaration(statement);
  }
  return true;
}

//# sourceMappingURL=strict-mode.js.map
