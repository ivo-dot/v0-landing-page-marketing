import type { Metadata } from "next"
import ArticlePage, { articleJsonLd, articleBreadcrumb, faqJsonLd } from "@/components/dk-article"
import { postBySlug, otherPosts } from "@/components/blog-posts"
import "../../didakto-redesign.css"

const post = postBySlug("reportes-que-sirven-vs-vanidad")!
const URL = "https://didaktomarketing.com/blog/" + post.slug
const lede = `Si el reporte mensual de tu agencia te deja con la sensación de 'suena bien pero no sé si funcionó', el problema no sos vos: es el reporte.`

const faqs = [
  {
    "q": "¿Cuáles son las métricas de vanidad más usadas por las agencias?",
    "a": "Impresiones, alcance, clics sin contexto, CTR aislado y engagement en redes sociales. Todas suben casi automáticamente con más presupuesto, sin importar si generan resultados de negocio reales."
  },
  {
    "q": "¿Qué debería incluir un buen reporte mensual de una agencia B2B?",
    "a": "Como mínimo: costo por lead calificado (no total), pipeline generado por canal, ROAS desglosado por canal y costo por cliente adquirido. Todo comparado contra los meses anteriores, no como dato aislado."
  },
  {
    "q": "¿Por qué mi agencia no me muestra pipeline o clientes en el reporte?",
    "a": "Casi siempre porque no tiene integrado el CRM con las plataformas de publicidad. Sin esa conexión es imposible reportar algo distinto a impresiones y clics, porque no hay forma de saber qué pasó después del lead."
  },
  {
    "q": "¿Cada cuánto debería revisar los reportes con mi agencia?",
    "a": "Mensualmente como mínimo, con una reunión de 20 a 30 minutos enfocada en resultados de negocio, no en actividad. Revisiones semanales de números tácticos (CPL, gasto) son útiles como complemento, no como reemplazo."
  }
]

export const metadata: Metadata = {
  title: "Reportes que sirven vs. reportes de vanidad | Didakto Marketing",
  description: "Qué métricas de vanidad usan las agencias para tapar resultados flojos y qué deberías exigir en cambio: CPL real, pipeline, ROAS por canal. Con tabla comparativa.",
  alternates: { canonical: URL },
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(post, lede)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleBreadcrumb(post)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
      <ArticlePage post={post} lede={lede} faqs={faqs} related={otherPosts(post.slug).slice(0, 3)}>
        <div className="keytakeaway">
          <b>Respuesta corta</b>
          <p dangerouslySetInnerHTML={{ __html: `Un reporte sirve cuando conecta la inversión con pipeline y clientes, no cuando muestra impresiones y alcance en aumento. Si tu agencia no puede explicar el costo por lead calificado y el ROAS por canal en cinco minutos, el reporte es de vanidad.` }} />
        </div>
        <div dangerouslySetInnerHTML={{ __html: `<p>Todos los meses pasa lo mismo: llega el PDF de 20 slides, con gráficos en verde, flechas para arriba y un resumen que dice "excelente desempeño". Y sin embargo, cuando el dueño o el gerente comercial pregunta "¿pero cuántos clientes salieron de esto?", nadie tiene la respuesta a mano.</p><p>Eso no es un reporte. Es un informe de actividad disfrazado de resultado. Y en Didakto lo vemos constantemente cuando auditamos cuentas que vienen de otra agencia: hay actividad de sobra, pero falta la línea que conecta esa actividad con la caja del cliente.</p><h2>Por qué existen las métricas de vanidad</h2><p>No son un error, son una estrategia. Las métricas de vanidad —impresiones, alcance, clics, "engagement"— casi siempre suben. Cuanto más presupuesto metés, más impresiones generás, sin importar si esas impresiones sirven para algo. Eso las convierte en el material perfecto para un reporte que necesita mostrar progreso constante, mes a mes, sin excepción.</p><p>El problema es que ninguna de esas métricas está atada al negocio. Podés duplicar el alcance y vender exactamente lo mismo. Podés bajar el CPC y aun así estar pagando leads que jamás califican. Si tu agencia reporta solo esto, está optimizando para el informe, no para tu cuenta bancaria.</p><h2>Las métricas de vanidad más comunes</h2><ul><li><strong>Impresiones:</strong> cuántas veces se mostró el anuncio. No dice nada sobre si alguien lo vio de verdad o le importó.</li><li><strong>Alcance:</strong> cuántas personas únicas lo vieron. Sube casi automáticamente con más presupuesto.</li><li><strong>Clics sin contexto:</strong> un clic no es una conversión. Podés tener miles de clics de gente que rebota en tres segundos.</li><li><strong>CTR aislado:</strong> un CTR alto con una landing que no convierte es tráfico desperdiciado, no un logro.</li><li><strong>"Engagement" en redes:</strong> likes y comentarios en una campaña de generación de leads B2B casi nunca se traducen en pipeline.</li></ul><blockquote>Una métrica que sube todos los meses sin excepción no está midiendo resultados: está midiendo presupuesto.</blockquote><h2>Qué deberías mirar en cambio</h2><p>Las métricas que sirven tienen algo en común: se pueden atar a una decisión de negocio. Si sube o baja, vos sabés qué hacer con esa información.</p><ul><li><strong>CPL real vs. CPL de vanidad:</strong> no alcanza con "costo por lead". Hay que separar leads calificados de leads basura. Ya escribimos sobre esto en detalle en <a href="/blog/costo-por-lead-vs-costo-por-cliente">costo por lead vs. costo por cliente</a>: el CPL sin filtro es la métrica de vanidad más disfrazada de métrica real que existe.</li><li><strong>Pipeline generado:</strong> cuánta oportunidad comercial (en pesos o dólares) entró al CRM atribuible a cada canal, no solo cuántos formularios se llenaron.</li><li><strong>ROAS por canal:</strong> no ROAS general de la cuenta, sino desglosado: Google Search, Meta, LinkedIn. Un canal puede estar subsidiando a otro y nadie se entera si se mira todo junto.</li><li><strong>Costo por cliente (no por lead):</strong> la métrica que de verdad le importa a un gerente comercial o financiero.</li><li><strong>Tasa de conversión de lead a oportunidad y de oportunidad a cliente:</strong> si esta tasa cae, el problema puede estar en la calidad del tráfico, no en el volumen.</li></ul><h2>El problema de fondo: atribución</h2><p>Casi todas las métricas de vanidad sobreviven porque nadie conecta el dato de marketing con el dato de ventas. Si tu agencia solo mira el Ads Manager y nunca entra al CRM, es matemáticamente imposible que te muestre algo distinto a impresiones y clics. Para reportar pipeline y clientes hace falta integrar conversiones offline, algo que explicamos paso a paso en <a href="/blog/google-ads-hubspot-conversiones-offline">Google Ads + HubSpot: conversiones offline</a>. Sin esa integración, el reporte mensual es, en el mejor de los casos, una foto parcial.</p><h2>Vanidad vs. real: tabla comparativa</h2><div class="dktable"><table><thead><tr><th>Métrica de vanidad</th><th>Qué muestra en realidad</th><th>Métrica real equivalente</th></tr></thead><tbody><tr><td>Impresiones</td><td>Cuánto presupuesto se gastó en mostrar el anuncio</td><td>Costo por lead calificado</td></tr><tr><td>Alcance</td><td>Tamaño de la audiencia impactada, no interés real</td><td>Tasa de conversión de visitante a lead</td></tr><tr><td>Clics</td><td>Curiosidad momentánea, no intención de compra</td><td>Pipeline generado ($) por canal</td></tr><tr><td>CTR general</td><td>Atractivo del anuncio, no de la oferta</td><td>ROAS por canal, desglosado</td></tr><tr><td>"Engagement" (likes/comentarios)</td><td>Actividad social, casi nunca ligada a venta B2B</td><td>Costo por cliente adquirido</td></tr><tr><td>Leads totales</td><td>Volumen, sin filtro de calidad</td><td>Leads calificados / oportunidades reales</td></tr></tbody></table></div><h2>Cómo debería ser una reunión mensual con tu agencia</h2><p>Una reunión mensual que sirve dura entre 20 y 30 minutos y sigue más o menos esta estructura:</p><ul><li><strong>1. Resultado de negocio primero:</strong> cuánto pipeline y cuántos clientes generó cada canal este mes, comparado con el anterior.</li><li><strong>2. Costo por cliente y por lead calificado:</strong> con la evolución de los últimos 3 a 6 meses, no un dato aislado.</li><li><strong>3. Qué se optimizó y por qué:</strong> qué campaña se pausó, qué segmento se amplió, y qué dato de ventas motivó ese cambio.</li><li><strong>4. Qué se va a probar el próximo mes:</strong> una hipótesis concreta, no "seguimos optimizando".</li><li><strong>5. Cinco minutos para preguntas incómodas:</strong> si tu agencia no deja espacio para que preguntes "¿por qué subió el CPL este mes?" sin ponerse a la defensiva, es una señal de alerta.</li></ul><p>Si en esa reunión nunca aparece la palabra "cliente" o "pipeline", y sí aparecen quince gráficos de impresiones, ya sabés qué está pasando.</p><h2>Una señal simple para chequear ahora mismo</h2><p>Agarrá el último reporte que te mandó tu agencia. Contá cuántos números están atados directamente a decisiones de negocio (costo por cliente, ROAS por canal, pipeline) versus cuántos son actividad (impresiones, alcance, clics). Si la proporción es más de la mitad actividad, no estás recibiendo un reporte: estás recibiendo un justificativo de factura.</p><h2>En resumen</h2><p>Un reporte de agencia que sirve responde una sola pregunta: ¿la inversión de este mes generó más clientes al mismo costo o menos? Todo lo demás —impresiones, alcance, clics sueltos— es ruido que se usa para llenar slides cuando esa pregunta no tiene buena respuesta. Si tu reporte mensual no conecta con el CRM ni con el costo por cliente, es momento de exigir otra cosa o de cambiar de <a href="/agencia-de-publicidad-digital">agencia de publicidad digital</a> que sí lo haga.</p>` }} />
      </ArticlePage>
    </>
  )
}
