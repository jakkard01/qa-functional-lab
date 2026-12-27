# Shipping threshold — audit evidence

Historical exercise, 21 December 2026. Selected lines transcribed from the user's saved terminal output; directory paths and personal system identifiers omitted. This is an excerpt, not a raw log.

```text
===== INTEGRIDAD TESTS =====
PASS: pruebas intactas
===== CAMBIOS REALES =====
-    return subtotal > 8000 ? 0 : 690;
+    return subtotal >= 8000 ? 0 : 690;
PASS: únicamente corrección autorizada
===== TEST INDEPENDIENTE =====
v20.20.0
TAP version 13
# Subtest: Pedido de 7999 centimos
ok 1 - Pedido de 7999 centimos
# Subtest: Pedido de 8000 centimos
ok 2 - Pedido de 8000 centimos
# Subtest: Pedido de 8001 centimos
ok 3 - Pedido de 8001 centimos
# tests 3
# pass 3
# fail 0
PASS - AUDITORIA TECNICA
```

Scope: isolated copy, one boundary condition. No claim that the original project was released, all defects closed or commercial acceptance obtained. The public reproduction is independently runnable; its test file does not impersonate the private original.
