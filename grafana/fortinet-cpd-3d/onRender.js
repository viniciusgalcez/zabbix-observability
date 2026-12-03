// Atualiza métricas a cada refresh do painel (dispara onpanelupdate definido no onInit)
if (typeof htmlNode !== 'undefined' && typeof htmlNode.onpanelupdate === 'function') {
  htmlNode.onpanelupdate();
}
