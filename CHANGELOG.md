# Registro de cambios

## 1.2.1

- Corrige un fallo intermitente al firmar con `signXml` o `createSigner`. Si el reloj cambiaba de segundo durante la firma, la hora del XML podía diferir de la que se usó para calcular el resumen de `SignedProperties`. Ahora ambas se toman del mismo instante.

## 1.2.0

- Añade `createSigner({ p12, password })` y el tipo `Signer` (`{ certificate, sign }`) para abrir un certificado `.p12` una sola vez y reutilizar su clave privada, sus metadatos y los fragmentos estáticos de la firma XAdES-BES en múltiples documentos, manteniendo el ciclo de vida de la clave en memoria bajo tu control.

## 1.1.0

- Exporta `CERTIFICATE_KINDS` y el tipo `CertificateKind` en el subcamino ligero `firma-sri/certificate-kinds`, sin dependencias en tiempo de ejecución ni código de firma o XML.

## 1.0.3

- `certificateHolds` solo acepta el RUC que consta en el certificado. Usa la cédula seguida de `001` cuando el certificado no trae RUC, para que la firma de un representante legal no se confunda con su firma personal.

## 1.0.2

El README incluye un ejemplo de firma y verificación con un certificado de prueba y un enlace al sitio de la biblioteca. El repositorio ahora está en la organización Fiscalbase. El archivo de bloqueo actualiza `node-forge` a 1.4.4. No cambia la API ni el perfil de firma.

## 1.0.1

Sin cambios en el código de la librería.

- La licencia fecha el copyright en 2026, el año en que se publicó.
- La publicación sale de tres trabajos con un solo permiso cada uno y espera la aprobación del autor.

## 1.0.0

Primera versión.

- `signXml` firma un comprobante electrónico del SRI con un certificado `.p12`: una firma XAdES-BES envuelta, con RSA-SHA1 como especifica la ficha técnica, o con RSA-SHA256.
- `verifySignature` comprueba la firma de un comprobante y devuelve el certificado que lo firmó y la hora de la firma.
- `readCertificate` lee de un `.p12` el titular, su RUC y su cédula, la entidad de certificación y la vigencia. `certificateHolds` dice si el certificado identifica a un RUC.
- `createSelfSignedCertificate`, en `firma-sri/testing`, crea un certificado autofirmado para pruebas.
