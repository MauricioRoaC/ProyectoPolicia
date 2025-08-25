// Contenidos de ejemplo para Trámites
const PASOS_TRAMITES = {
  carnet: {
    titulo: "Trámite de Carnet de Identidad",
    html: `
      <ol>
        <li>Presentar certificado de nacimiento original.</li>
        <li>Cédula de identidad del tutor (si corresponde).</li>
        <li>Cancelar el costo establecido en ventanilla.</li>
        <li>Registro de datos y toma de fotografía.</li>
        <li>Retiro del documento en la fecha indicada.</li>
      </ol>
      <p class="text-muted mt-3">* Información referencial para el prototipo.</p>
    `,
    descarga: "#"
  },
  soat: {
    titulo: "Trámite SOAT",
    html: `
      <ol>
        <li>Presentar RUAT y cédula de identidad.</li>
        <li>Verificación del vehículo y datos del propietario.</li>
        <li>Pago del SOAT en entidad autorizada.</li>
        <li>Entrega de comprobante y adhesivo.</li>
      </ol>
      <p class="text-muted mt-3">* Información referencial para el prototipo.</p>
    `,
    descarga: "#"
  },
  antecedentes: {
    titulo: "Certificado de Antecedentes",
    html: `
      <ol>
        <li>Formulario de solicitud (ventanilla).</li>
        <li>Cédula de identidad vigente.</li>
        <li>Pago en caja y registro de huellas.</li>
        <li>Impresión del certificado.</li>
      </ol>
      <p class="text-muted mt-3">* Información referencial para el prototipo.</p>
    `,
    descarga: "#"
  }
};

function abrirTramite(key){
  const data = PASOS_TRAMITES[key];
  if(!data) return;
  document.getElementById('modalTramiteTitulo').innerText = data.titulo;
  document.getElementById('modalTramiteBody').innerHTML = data.html;
  document.getElementById('tramiteDescargar').setAttribute('href', data.descarga);
  const modal = new bootstrap.Modal(document.getElementById('modalTramite'));
  modal.show();
}

// Contenidos de ejemplo para Novedades
const NOVEDADES = {
  n1: {
    titulo: "Operativo de prevención en mercados",
    cuerpo: `
      <p>Se desarrollaron patrullajes y controles preventivos en diferentes mercados para fortalecer la seguridad ciudadana.</p>
      <p>Se brindó información a comerciantes y vecinos sobre líneas de emergencia y recomendaciones.</p>
    `,
    link: "#"
  },
  n2: {
    titulo: "Capacitación a vecinos",
    cuerpo: `
      <p>Se realizó un taller de buenas prácticas de seguridad barrial con participación de juntas vecinales.</p>
      <ul><li>Comunicación efectiva con la estación.</li><li>Redes de apoyo barrial.</li><li>Uso responsable de líneas de emergencia.</li></ul>
    `,
    link: "#"
  },
  n3: {
    titulo: "Campaña vial en colegios",
    cuerpo: `
      <p>Estudiantes recibieron charlas sobre educación vial, uso del cinturón de seguridad y cruce seguro.</p>
    `,
    link: "#"
  },
  n4: {
    titulo: "Atención 24/7 en feriados",
    cuerpo: `<p>Se reforzaron guardias y patrullajes durante los feriados para mantener el orden y la seguridad.</p>`,
    link: "#"
  },
  n5: {
    titulo: "Recuperación de objetos",
    cuerpo: `<p>Se realizó la devolución de objetos extraviados tras verificación correspondiente.</p>`,
    link: "#"
  },
  n6: {
    titulo: "Coordinación interinstitucional",
    cuerpo: `<p>Se establecieron mesas de trabajo con instituciones para acciones conjuntas de prevención.</p>`,
    link: "#"
  }
};

function abrirNovedad(id){
  const n = NOVEDADES[id];
  if(!n) return;
  document.getElementById('modalNovedadTitulo').innerText = n.titulo;
  document.getElementById('modalNovedadBody').innerHTML = n.cuerpo;
  document.getElementById('novedadCompartir').setAttribute('href', n.link);
  const modal = new bootstrap.Modal(document.getElementById('modalNovedad'));
  modal.show();
}
