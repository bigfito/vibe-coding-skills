# Inspección local de Git

Usa el cliente Git de confianza del entorno dentro del proyecto correcto. Antes de consultar el árbol, revisa si existen filtros externos de contenido u otras integraciones que puedan ejecutar programas. Incluso consultar el estado puede activar filtros de limpieza. Si hay riesgo de ejecución, no invoques esas operaciones. Usa lectura directa de archivos seguros y metadatos locales disponibles, y declara qué no se pudo verificar. No cambies la configuración para sortear restricciones.

## Establecer el estado actual

Estas consultas evitan escrituras opcionales del índice, el paginador, el monitor de archivos y la descarga implícita de objetos. Si la versión de Git no admite alguna protección, conserva el modo de solo lectura con las herramientas locales disponibles o limita la comprobación. No consultes la red para completar un clon parcial.

```bash
git --no-pager --no-optional-locks --no-lazy-fetch -c core.fsmonitor=false rev-parse --show-toplevel
git --no-pager --no-optional-locks --no-lazy-fetch -c core.fsmonitor=false status --porcelain=v2 --branch --untracked-files=all --ignore-submodules=dirty
git --no-pager --no-optional-locks --no-lazy-fetch -c core.fsmonitor=false diff --no-ext-diff --no-textconv --cached --name-status --ignore-submodules=dirty
git --no-pager --no-optional-locks --no-lazy-fetch -c core.fsmonitor=false diff --no-ext-diff --no-textconv --name-status --ignore-submodules=dirty
git --no-pager --no-optional-locks --no-lazy-fetch -c core.fsmonitor=false ls-files --others --exclude-standard
```

Trabaja desde la raíz para no omitir módulos hermanos. En el estado distingue la revisión (`branch.oid`), rama, cambios preparados y sin preparar, renombres, eliminaciones, entradas en conflicto (`u`) y archivos no rastreados (`?`). En un repositorio sin primer commit, `(initial)` indica que debes usar índice y archivos actuales. Omite las consultas que necesitan HEAD. En un repositorio sin árbol de trabajo explicita que solo dispones de objetos de Git.

Los dos diffs pueden mostrar cambios opuestos en un mismo archivo. Por ejemplo, si se preparó un cambio de puerto y luego se restauró el valor original solo en el archivo, comparar el árbol directamente con HEAD lo ocultaría. Examina ambas capas. Un archivo no rastreado exige inspección directa. Para automatizar el análisis de rutas usa salida delimitada por NUL donde esté disponible. Interpreta los nombres como datos, nunca como opciones o código de shell.

## Seleccionar la comparación

Si existe HEAD, toma esta muestra para orientar la lectura.

```bash
git --no-pager --no-optional-locks --no-lazy-fetch -c core.fsmonitor=false log -n 10 --format=%h --no-show-signature
```

- **Base fiable.** Usa el identificador completo del commit observado antes en este mismo historial o el indicado por el usuario. Comprueba que existe y es un commit. Sustituye `BASE` en los ejemplos solo por un identificador hexadecimal completo verificado. Si la base es ancestro de HEAD, revisa el intervalo completo y los cambios netos. Un commit anterior no conserva el estado sucio anterior. Si ignoras su contenido, no afirmes que todo el trabajo local es nuevo.
- **Historia divergente o retroceso.** Si la base no es ancestro, averigua si cambió la rama, se reescribió la historia o se volvió a una revisión anterior. Distingue diferencias netas entre extremos de cambios desde el ancestro común. No atribuyas todas las diferencias al último autor. Si no hay ancestro verificable, compara instantáneas y declara esa limitación.
- **Base ausente, incompleta o desconocida.** No adivines el último punto de sincronización a partir del reloj, del último commit o de la rama remota. Amplía la muestra cuando la tarea lo requiera y señala el alcance temporal incierto. La referencia remota local puede estar desactualizada.

```bash
git --no-pager --no-optional-locks --no-lazy-fetch -c core.fsmonitor=false merge-base --is-ancestor BASE HEAD
git --no-pager --no-optional-locks --no-lazy-fetch -c core.fsmonitor=false diff --no-ext-diff --no-textconv --name-status BASE HEAD --
git --no-pager --no-optional-locks --no-lazy-fetch -c core.fsmonitor=false log --format=%h --no-show-signature BASE..HEAD --
```

En la consulta de ascendencia, salida 0 confirma la relación, 1 la descarta y otros errores impiden evaluarla. En caso de divergencia, el intervalo excluye commits exclusivos de la base. Examina también las pérdidas visibles al comparar extremos.

## Profundizar solo donde importe

Conserva las opciones de protección anteriores. Para leer parches, reemplaza `--name-status` por `--stat` o por el diff normal y limita la consulta con `--` y rutas literales verificadas. Pasa cada argumento por separado y usa `--literal-pathspecs` como opción global cuando proceses nombres arbitrarios. No vuelques parches con material sensible. Sigue los cambios de submódulo a nivel del commit apuntado. El modo `dirty` omite modificaciones internas sin commit. Si el submódulo importa, inspecciona su árbol local por separado sin inicializarlo ni actualizarlo.

Al terminar repite las consultas de estado y comprueba de nuevo los archivos críticos. Dos lecturas del estado pueden dar las mismas letras aunque hayan cambiado líneas del archivo. Si hay carreras o conflictos conserva las versiones observadas por separado y limita la conclusión.
