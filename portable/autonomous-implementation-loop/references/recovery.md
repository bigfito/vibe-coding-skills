# Recuperación por problema

Conserva el fallo inicial y su firma estable (prueba y causa, sin rutas efímeras). Distingue error de producto, entorno, criterio incompleto y fallo intermitente. Anota diagnóstico y una hipótesis comprobable. Evita repetir una acción fallida idéntica salvo que exista evidencia diagnóstica nueva o un cambio de estrategia.

Después de cada corrección añade a `attempts` un objeto como el siguiente.

```json
{"problem":"T1-validación","signature":"valor vacío aceptado","change":"normalizar antes de validar","outcome":"siguen fallando 2 de 5","progress":false}
```

Mantén el mismo `problem` mientras investigas la misma causa aunque varíe la firma. Solo cuenta como progreso una mejora medible y descrita en el resultado, como reducir de dos fallos a uno sin perder cobertura. Reinicia el contador de ese problema al mejorar. Los fallos de otras causas no lo reinician. Conserva el historial.

Al acumular `threshold` correcciones consecutivas sin mejora (3 por defecto, entero positivo configurable), detén la estrategia. Revisa la causa, busca alternativas, verifica si falta información y anota el nuevo enfoque en `review` del último intento. Puedes continuar con una alternativa fundamentada. El umbral por sí solo nunca agota la tarea. Si no hay alternativa viable registra BLOCKED, la dependencia externa concreta y cómo desbloquearla. Sigue con otros trabajos posibles. Tras resolver la causa conserva la evidencia del antes y después y actualiza los criterios.

Si te interrumpen, usa `stop` igual a INTERRUPTED y guarda el próximo paso si es posible. Al reanudar retira la señal tras revalidar. Para un corte parcial acordado usa PARTIALLY_COMPLETED. Usa `null` durante la ejecución.
