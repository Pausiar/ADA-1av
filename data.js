// ============== PREGUNTAS TIPO TEST ==============
const QUESTIONS = [
  // ---------- File / Fitxers ----------
  {
    q: "¿Qué clase de Java se usa para representar la ruta de un fichero o directorio sin abrirlo?",
    opts: ["FileReader", "File", "FileInputStream", "Path"],
    correct: 1,
    explain: "La clase java.io.File representa rutas; no abre el fichero ni lee contenido."
  },
  {
    q: "¿Qué método de File devuelve true si el fichero existe en disco?",
    opts: ["isFile()", "canRead()", "exists()", "isReal()"],
    correct: 2,
    explain: "exists() comprueba si la ruta existe (sea fichero o directorio)."
  },
  {
    q: "Para crear un directorio incluyendo los padres que no existan se usa:",
    opts: ["mkdir()", "mkdirs()", "createDir()", "createNewFile()"],
    correct: 1,
    explain: "mkdirs() crea el directorio y todos los intermedios necesarios."
  },
  {
    q: "createNewFile() devuelve false cuando:",
    opts: ["Hay error de permisos", "El fichero ya existe", "El nombre es nulo", "La ruta no es absoluta"],
    correct: 1,
    explain: "Devuelve false si el fichero ya existía; lanza IOException ante otros errores."
  },

  // ---------- Streams ----------
  {
    q: "¿Cuál es la diferencia principal entre Byte Streams y Character Streams?",
    opts: [
      "Los Byte Streams son más rápidos siempre",
      "Byte Streams trabajan con bytes (8 bits) y Character Streams con caracteres Unicode (16 bits)",
      "Los Character Streams solo sirven para XML",
      "No hay diferencia, son sinónimos"
    ],
    correct: 1,
    explain: "InputStream/OutputStream → bytes; Reader/Writer → caracteres Unicode."
  },
  {
    q: "¿Qué clase usarías para leer texto de un fichero línea a línea de forma eficiente?",
    opts: ["FileInputStream", "BufferedReader", "DataInputStream", "RandomAccessFile"],
    correct: 1,
    explain: "BufferedReader tiene readLine() y usa buffer interno para eficiencia."
  },
  {
    q: "¿Cuál es la clase apropiada para escribir bytes en un fichero binario (ej. imagen)?",
    opts: ["FileWriter", "PrintWriter", "FileOutputStream", "BufferedReader"],
    correct: 2,
    explain: "FileOutputStream escribe bytes crudos; FileWriter es para texto."
  },
  {
    q: "¿Para qué sirve envolver un FileOutputStream en un BufferedOutputStream?",
    opts: [
      "Para cifrar los datos",
      "Para reducir las llamadas al disco usando un buffer en memoria",
      "Para convertir bytes en caracteres",
      "Para serializar objetos"
    ],
    correct: 1,
    explain: "El buffer acumula escrituras y las vuelca de golpe → muchísimo más rápido."
  },
  {
    q: "¿Qué método debe llamarse al terminar de usar un stream?",
    opts: ["finish()", "end()", "close()", "stop()"],
    correct: 2,
    explain: "close() libera los recursos. Mejor aún usar try-with-resources."
  },

  // ---------- Serialización ----------
  {
    q: "Para que un objeto Java pueda serializarse, su clase debe:",
    opts: [
      "Heredar de Object",
      "Implementar la interfaz Serializable",
      "Tener un constructor sin argumentos público",
      "Estar en el paquete java.io"
    ],
    correct: 1,
    explain: "Serializable es una interfaz marcadora (sin métodos) que indica que el objeto se puede serializar."
  },
  {
    q: "¿Qué clase se usa para serializar objetos a un fichero?",
    opts: ["ObjectOutputStream", "FileWriter", "PrintStream", "DataOutputStream"],
    correct: 0,
    explain: "ObjectOutputStream.writeObject(obj) serializa el objeto."
  },
  {
    q: "¿Qué palabra clave evita que un campo se serialice?",
    opts: ["volatile", "static", "transient", "private"],
    correct: 2,
    explain: "transient indica que el campo NO se serializa (útil para contraseñas, caches…)."
  },
  {
    q: "¿Para qué sirve serialVersionUID?",
    opts: [
      "Es la fecha de creación de la clase",
      "Verifica compatibilidad entre la clase serializada y la que deserializa",
      "Es el identificador único del objeto en disco",
      "Cifra los datos serializados"
    ],
    correct: 1,
    explain: "Si los UID no coinciden al deserializar → InvalidClassException."
  },
  {
    q: "¿Qué clase deserializa objetos desde un fichero?",
    opts: ["ObjectInputStream", "FileReader", "Scanner", "DataInputStream"],
    correct: 0,
    explain: "ObjectInputStream.readObject() devuelve el Object."
  },
  {
    q: "Al serializar, los campos `static` se guardan en el .dat?",
    opts: ["Sí, siempre", "No, son de la clase, no del objeto", "Solo si son public", "Solo si son final"],
    correct: 1,
    explain: "Los static pertenecen a la clase y NO se serializan."
  },

  // ---------- RandomAccessFile ----------
  {
    q: "¿Qué clase permite leer y escribir en cualquier posición de un fichero?",
    opts: ["FileInputStream", "BufferedWriter", "RandomAccessFile", "ObjectOutputStream"],
    correct: 2,
    explain: "RandomAccessFile permite acceso aleatorio mediante seek(posición)."
  },
  {
    q: "Para abrir un RandomAccessFile en modo lectura/escritura:",
    opts: ['new RandomAccessFile(f, "r")', 'new RandomAccessFile(f, "rw")', 'new RandomAccessFile(f, "w")', 'new RandomAccessFile(f, "rwx")'],
    correct: 1,
    explain: '"r" = solo lectura; "rw" = lectura y escritura.'
  },
  {
    q: "¿Cuántos bytes ocupa un int escrito con writeInt()?",
    opts: ["1", "2", "4", "8"],
    correct: 2,
    explain: "int = 4 bytes. long = 8, double = 8, short = 2, char = 2."
  },
  {
    q: "Para situarse en el byte 40 del fichero:",
    opts: ["raf.position(40)", "raf.move(40)", "raf.seek(40)", "raf.goTo(40)"],
    correct: 2,
    explain: "seek(long pos) coloca el puntero en esa posición absoluta."
  },
  {
    q: "Si quiero escribir el int número N en su posición correcta (registros de 4 bytes), ¿dónde hago seek?",
    opts: ["seek(N)", "seek(N * 4)", "seek(N / 4)", "seek(N + 4)"],
    correct: 1,
    explain: "Posición = índice × tamaño de registro. Para ints: N * 4 bytes."
  },
  {
    q: "¿Qué devuelve length() en RandomAccessFile?",
    opts: ["Número de líneas", "Número de bytes del fichero", "Posición actual", "Número de objetos"],
    correct: 1,
    explain: "length() devuelve el tamaño en bytes."
  },

  // ---------- JSON / Jackson ----------
  {
    q: "¿Qué clase de Jackson convierte objetos Java a JSON y viceversa?",
    opts: ["JsonParser", "ObjectMapper", "JsonNode", "JsonFactory"],
    correct: 1,
    explain: "ObjectMapper es la clase principal de Jackson."
  },
  {
    q: "Para convertir un objeto Java a String JSON:",
    opts: [
      "mapper.toJson(obj)",
      "mapper.writeValueAsString(obj)",
      "obj.toJson()",
      "mapper.serialize(obj)"
    ],
    correct: 1,
    explain: "writeValueAsString(obj) devuelve la cadena JSON. writeValue(file, obj) escribe a fichero."
  },
  {
    q: "Para leer un JSON desde fichero y convertirlo a un objeto Persona:",
    opts: [
      "mapper.fromJson(file, Persona.class)",
      "mapper.readValue(file, Persona.class)",
      "mapper.parse(file, Persona.class)",
      "new Persona(file)"
    ],
    correct: 1,
    explain: "readValue(src, Class) deserializa JSON a objeto."
  },
  {
    q: "¿Qué anotación de Jackson cambia el nombre de una propiedad en el JSON resultante?",
    opts: ["@JsonName", "@JsonProperty", "@JsonField", "@JsonRename"],
    correct: 1,
    explain: '@JsonProperty("nom_personalizat") cambia el nombre del campo en JSON/XML.'
  },
  {
    q: "¿Qué anotación ignora un campo al serializar/deserializar?",
    opts: ["@JsonSkip", "@JsonIgnore", "@Transient", "@NoSerialize"],
    correct: 1,
    explain: "@JsonIgnore omite el campo en JSON/XML."
  },
  {
    q: "Para que Jackson genere JSON bien formateado (indentado):",
    opts: [
      "mapper.enable(SerializationFeature.INDENT_OUTPUT)",
      "mapper.pretty()",
      "mapper.format(true)",
      "mapper.setIndent(4)"
    ],
    correct: 0,
    explain: "INDENT_OUTPUT activa la salida indentada (writerWithDefaultPrettyPrinter también vale)."
  },
  {
    q: "Para que Jackson deserialice JSON, normalmente la clase necesita:",
    opts: [
      "Implementar Serializable",
      "Constructor vacío y getters/setters (o usar @JsonCreator)",
      "Heredar de ObjectMapper",
      "Estar anotada con @Entity"
    ],
    correct: 1,
    explain: "Jackson usa constructor sin argumentos + setters por defecto."
  },

  // ---------- XML / Jackson XML ----------
  {
    q: "¿Qué clase de Jackson se usa para XML?",
    opts: ["ObjectMapper", "XmlMapper", "XmlParser", "JsonXmlMapper"],
    correct: 1,
    explain: "XmlMapper (del paquete jackson-dataformat-xml) hereda de ObjectMapper."
  },
  {
    q: "¿Qué anotación marca un campo como atributo XML en lugar de elemento?",
    opts: ["@XmlAttr", "@JacksonXmlProperty(isAttribute=true)", "@Attribute", "@XmlAttribute"],
    correct: 1,
    explain: "@JacksonXmlProperty(isAttribute=true) → atributo. Sin ella es elemento hijo."
  },
  {
    q: "¿Qué anotación se usa para listas en XML para evitar el wrapper extra?",
    opts: ["@JacksonXmlElementWrapper(useWrapping=false)", "@NoWrap", "@XmlList", "@JsonInline"],
    correct: 0,
    explain: "Por defecto Jackson envuelve listas en <items><item/>...</items>; con useWrapping=false se quita."
  },
  {
    q: "Para cambiar el nombre del elemento raíz en XML:",
    opts: ["@JsonProperty", "@JacksonXmlRootElement(localName=\"persones\")", "@XmlRoot", "@RootElement"],
    correct: 1,
    explain: '@JacksonXmlRootElement(localName="...") cambia el nombre del root.'
  },

  // ---------- Expresiones regulares ----------
  {
    q: "¿Qué representa \\d en una expresión regular?",
    opts: ["Cualquier letra", "Cualquier dígito 0-9", "Un espacio", "El final de línea"],
    correct: 1,
    explain: "\\d = dígito. \\w = palabra. \\s = espacio."
  },
  {
    q: "¿Qué clases se usan en Java para regex?",
    opts: ["Regex y Match", "Pattern y Matcher", "RegExp y Result", "String y Compare"],
    correct: 1,
    explain: "Pattern.compile(regex).matcher(text) → Matcher."
  },

  // ---------- IO vs NIO ----------
  {
    q: "¿Cuál es una diferencia clave entre IO y NIO en Java?",
    opts: [
      "NIO es más antiguo que IO",
      "NIO usa canales y buffers; IO usa streams",
      "NIO no soporta ficheros",
      "IO es asíncrono y NIO síncrono"
    ],
    correct: 1,
    explain: "NIO (java.nio) introduce Channels, Buffers, Selectors y la API Path/Files."
  }
];

// ============== EJERCICIOS PRÁCTICOS ==============
const EXERCISES = [
  {
    title: "1️⃣ Serializar en un .dat",
    desc: "Crea una clase Persona (nom, edat) Serializable y serializa una lista de personas en personas.dat. Después léelas y muéstralas.",
    code: `import java.io.*;
import java.util.*;

class Persona implements Serializable {
    private static final long serialVersionUID = 1L;
    private String nom;
    private int edat;

    public Persona(String nom, int edat) {
        this.nom = nom;
        this.edat = edat;
    }

    @Override
    public String toString() {
        return nom + " (" + edat + ")";
    }
}

public class SerialitzarDat {
    public static void main(String[] args) {
        List<Persona> llista = List.of(
            new Persona("Anna", 22),
            new Persona("Pere", 35),
            new Persona("Marc", 18)
        );

        // ----- ESCRIURE -----
        try (ObjectOutputStream oos =
                 new ObjectOutputStream(new FileOutputStream("personas.dat"))) {
            oos.writeObject(llista);
            System.out.println("Serialitzat correctament!");
        } catch (IOException e) {
            e.printStackTrace();
        }

        // ----- LLEGIR -----
        try (ObjectInputStream ois =
                 new ObjectInputStream(new FileInputStream("personas.dat"))) {
            List<Persona> llegida = (List<Persona>) ois.readObject();
            llegida.forEach(System.out::println);
        } catch (IOException | ClassNotFoundException e) {
            e.printStackTrace();
        }
    }
}`,
    tips: [
      "La clase DEBE implementar <code>Serializable</code>.",
      "Define siempre <code>serialVersionUID</code> para evitar <code>InvalidClassException</code>.",
      "Si un campo no se debe guardar, márcalo <code>transient</code>.",
      "Usa <b>try-with-resources</b> para cerrar el stream automáticamente."
    ]
  },
  {
    title: "2️⃣ RandomAccessFile: escribir un número en una posición X",
    desc: "Crea un fichero binario que almacene 10 enteros (inicialmente 0). Después, permite escribir un valor N en la posición X (índice del int).",
    code: `import java.io.*;

public class RandomAccesNumeros {
    public static void main(String[] args) throws IOException {
        File f = new File("numeros.dat");

        // ----- 1. INICIALITZAR amb 10 enters a 0 -----
        try (RandomAccessFile raf = new RandomAccessFile(f, "rw")) {
            for (int i = 0; i < 10; i++) {
                raf.writeInt(0);
            }
        }

        // ----- 2. ESCRIURE el valor 999 en la posició 4 -----
        int posicio = 4;
        int valor   = 999;

        try (RandomAccessFile raf = new RandomAccessFile(f, "rw")) {
            // CLAU: cada int ocupa 4 bytes
            raf.seek(posicio * 4L);
            raf.writeInt(valor);
        }

        // ----- 3. LLEGIR tots els enters -----
        try (RandomAccessFile raf = new RandomAccessFile(f, "r")) {
            for (int i = 0; i < 10; i++) {
                System.out.println("Pos " + i + " = " + raf.readInt());
            }
        }
    }
}`,
    tips: [
      "Cada <code>int</code> ocupa <b>4 bytes</b> → <code>seek(pos * 4)</code>.",
      "Tipos: <code>byte</code>=1, <code>short</code>=2, <code>char</code>=2, <code>int</code>=4, <code>long</code>=8, <code>double</code>=8.",
      "Si trabajas con <code>String</code> de longitud fija usa <code>writeChars()</code> y reserva el espacio.",
      "Modo <code>\"r\"</code> = solo lectura; <code>\"rw\"</code> = lectura/escritura."
    ]
  },
  {
    title: "3️⃣ Buffer para serializar un .dat",
    desc: "Serializa una lista grande de objetos usando BufferedOutputStream/BufferedInputStream para mejorar rendimiento.",
    code: `import java.io.*;
import java.util.*;

class Producte implements Serializable {
    private static final long serialVersionUID = 1L;
    private String nom;
    private double preu;

    public Producte(String nom, double preu) {
        this.nom = nom;
        this.preu = preu;
    }

    @Override
    public String toString() {
        return nom + " - " + preu + " €";
    }
}

public class SerialitzarAmbBuffer {
    public static void main(String[] args) {
        List<Producte> productes = new ArrayList<>();
        for (int i = 0; i < 10_000; i++) {
            productes.add(new Producte("Producte_" + i, i * 1.5));
        }

        // ----- ESCRIURE amb BUFFER -----
        try (ObjectOutputStream oos = new ObjectOutputStream(
                new BufferedOutputStream(
                    new FileOutputStream("productes.dat")))) {
            oos.writeObject(productes);
            System.out.println("Serialitzats " + productes.size() + " productes.");
        } catch (IOException e) {
            e.printStackTrace();
        }

        // ----- LLEGIR amb BUFFER -----
        try (ObjectInputStream ois = new ObjectInputStream(
                new BufferedInputStream(
                    new FileInputStream("productes.dat")))) {
            List<Producte> llegits = (List<Producte>) ois.readObject();
            System.out.println("Llegits: " + llegits.size());
            System.out.println("Primer:  " + llegits.get(0));
            System.out.println("Últim:   " + llegits.get(llegits.size() - 1));
        } catch (IOException | ClassNotFoundException e) {
            e.printStackTrace();
        }
    }
}`,
    tips: [
      "El orden importa: <code>ObjectOutputStream → BufferedOutputStream → FileOutputStream</code>.",
      "El <b>buffer</b> acumula bytes en memoria y los vuelca de golpe → muchísimo más rápido.",
      "<code>close()</code> del envoltorio cierra TODA la cadena (try-with-resources)."
    ]
  },
  {
    title: "4️⃣ JSON ↔ POJO Java con Jackson",
    desc: "Convierte un objeto Java a JSON, guárdalo en fichero, vuelve a leerlo y muéstralo.",
    code: `import com.fasterxml.jackson.databind.*;
import com.fasterxml.jackson.annotation.*;
import java.io.*;
import java.util.*;

class Alumne {
    @JsonProperty("nom_complet")
    private String nom;

    private int edat;

    @JsonIgnore
    private String password;

    private List<String> assignatures;

    public Alumne() {} // OBLIGATORI per Jackson

    public Alumne(String nom, int edat, List<String> ass) {
        this.nom = nom;
        this.edat = edat;
        this.assignatures = ass;
    }

    // getters i setters
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public int getEdat() { return edat; }
    public void setEdat(int edat) { this.edat = edat; }
    public List<String> getAssignatures() { return assignatures; }
    public void setAssignatures(List<String> a) { this.assignatures = a; }

    @Override
    public String toString() {
        return nom + " (" + edat + ") - " + assignatures;
    }
}

public class JsonJackson {
    public static void main(String[] args) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        mapper.enable(SerializationFeature.INDENT_OUTPUT);

        Alumne a = new Alumne("Anna Garcia", 21,
                              List.of("ADA", "PSP", "DAW"));

        // ----- POJO -> JSON (a fitxer) -----
        mapper.writeValue(new File("alumne.json"), a);

        // ----- POJO -> JSON (a String) -----
        String json = mapper.writeValueAsString(a);
        System.out.println(json);

        // ----- JSON -> POJO -----
        Alumne llegit = mapper.readValue(new File("alumne.json"), Alumne.class);
        System.out.println("Llegit: " + llegit);
    }
}`,
    json: `{
  "nom_complet" : "Anna Garcia",
  "edat" : 21,
  "assignatures" : [ "ADA", "PSP", "DAW" ]
}`,
    tips: [
      "<code>ObjectMapper</code> es la clase central de Jackson.",
      "<code>writeValue(file, obj)</code> ↔ <code>readValue(file, Class)</code>.",
      "Necesita <b>constructor vacío</b> y getters/setters.",
      "<code>@JsonProperty(\"otro_nombre\")</code> cambia el nombre del campo en el JSON.",
      "<code>@JsonIgnore</code> omite un campo (ej. password)."
    ]
  },
  {
    title: "5️⃣ Anotaciones @JsonProperty, @JacksonXmlProperty, @JsonIgnore...",
    desc: "Ejemplo completo con todas las anotaciones que pueden caer: JSON y XML, atributos, listas sin wrapper, root element, etc.",
    code: `import com.fasterxml.jackson.annotation.*;
import com.fasterxml.jackson.dataformat.xml.annotation.*;
import com.fasterxml.jackson.dataformat.xml.XmlMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import java.io.File;
import java.util.*;

@JacksonXmlRootElement(localName = "biblioteca")
class Biblioteca {

    // Atribut XML:  <biblioteca nom="...">
    @JacksonXmlProperty(isAttribute = true)
    private String nom;

    // Llista SENSE wrapper -> <llibre/> <llibre/> directament
    @JacksonXmlElementWrapper(useWrapping = false)
    @JacksonXmlProperty(localName = "llibre")
    private List<Llibre> llibres;

    public Biblioteca() {}
    public Biblioteca(String nom, List<Llibre> ll) {
        this.nom = nom; this.llibres = ll;
    }

    public String getNom() { return nom; }
    public void setNom(String n) { this.nom = n; }
    public List<Llibre> getLlibres() { return llibres; }
    public void setLlibres(List<Llibre> l) { this.llibres = l; }
}

class Llibre {
    @JsonProperty("titol_complet")     // canvia el nom al JSON/XML
    private String titol;

    @JacksonXmlProperty(isAttribute = true) // atribut a XML
    private int any;

    @JsonIgnore                         // NO apareix mai
    private String notesInternes;

    public Llibre() {}
    public Llibre(String t, int a) { this.titol = t; this.any = a; }

    public String getTitol() { return titol; }
    public void setTitol(String t) { this.titol = t; }
    public int getAny() { return any; }
    public void setAny(int a) { this.any = a; }
}

public class AnotacionsDemo {
    public static void main(String[] args) throws Exception {
        Biblioteca b = new Biblioteca("Central", List.of(
            new Llibre("El Quixot", 1605),
            new Llibre("Tirant lo Blanc", 1490)
        ));

        // ---- XML ----
        XmlMapper xml = new XmlMapper();
        xml.enable(SerializationFeature.INDENT_OUTPUT);
        xml.writeValue(new File("biblio.xml"), b);
        System.out.println(xml.writeValueAsString(b));
    }
}`,
    xml: `<biblioteca nom="Central">
  <llibre any="1605">
    <titol_complet>El Quixot</titol_complet>
  </llibre>
  <llibre any="1490">
    <titol_complet>Tirant lo Blanc</titol_complet>
  </llibre>
</biblioteca>`,
    tips: [
      "<code>@JsonProperty(\"x\")</code> → renombra el campo en JSON y XML.",
      "<code>@JsonIgnore</code> → no aparece nunca.",
      "<code>@JacksonXmlProperty(isAttribute=true)</code> → se convierte en <b>atributo</b> XML.",
      "<code>@JacksonXmlElementWrapper(useWrapping=false)</code> → quita el wrapper extra de listas.",
      "<code>@JacksonXmlRootElement(localName=\"...\")</code> → renombra el elemento raíz.",
      "Para XML necesitas la dependencia <code>jackson-dataformat-xml</code>."
    ]
  },
  {
    title: "🎁 EXTRA: Leer/escribir texto con BufferedReader y BufferedWriter",
    desc: "Por si cae un ejercicio clásico de copia de fichero de texto.",
    code: `import java.io.*;

public class CopiarText {
    public static void main(String[] args) {
        try (BufferedReader br = new BufferedReader(new FileReader("origen.txt"));
             BufferedWriter bw = new BufferedWriter(new FileWriter("desti.txt"))) {

            String linia;
            int n = 0;
            while ((linia = br.readLine()) != null) {
                bw.write(linia);
                bw.newLine();
                n++;
            }
            System.out.println("Copiades " + n + " línies.");

        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}`,
    tips: [
      "<code>readLine()</code> devuelve <code>null</code> al llegar al final.",
      "<code>newLine()</code> escribe el salto de línea del sistema.",
      "try-with-resources cierra ambos automáticamente."
    ]
  }
];

// ============== RESUMEN ==============
const SUMMARY = [
  {
    title: "📚 Resumen del temario",
    html: `
<p>Este es el mapa mental del examen para repasar antes de hacer el test y los prácticos:</p>
<ul>
  <li><b>Introducción</b>: tipos de flujo, diferencia entre datos, streams y programa.</li>
  <li><b>Gestión de ficheros</b>: <code>File</code>, creación, borrado, rutas, directorios y propiedades básicas.</li>
  <li><b>Streams y buffers</b>: lectura/escritura de texto y binario, bufferizado, clases de entrada y salida.</li>
  <li><b>Serialización</b>: objetos a <code>.dat</code>, <code>Serializable</code>, <code>transient</code> y <code>serialVersionUID</code>.</li>
  <li><b>Acceso aleatorio</b>: <code>RandomAccessFile</code>, <code>seek()</code> y escritura en posiciones concretas.</li>
  <li><b>Gestión de contenido</b>: regex, JSON con Jackson y XML con Jackson XML.</li>
  <li><b>Proyecto de ficheros</b>: práctica de lectura/escritura, tratamiento de contenido y anotaciones.</li>
</ul>
<p><b>Lo que más suele caer</b>: serializar un objeto en <code>.dat</code>, usar <code>RandomAccessFile</code> para escribir en la posición correcta, bufferizar una escritura y convertir objetos Java a JSON/XML con anotaciones.</p>`
  },
  {
    title: "📁 Clase File",
    html: `
<ul>
  <li><code>exists()</code>, <code>isFile()</code>, <code>isDirectory()</code></li>
  <li><code>createNewFile()</code> → crea fichero vacío (false si ya existe)</li>
  <li><code>mkdir()</code> vs <code>mkdirs()</code> (este crea padres)</li>
  <li><code>delete()</code>, <code>renameTo(File)</code>, <code>length()</code></li>
  <li><code>list()</code> → String[], <code>listFiles()</code> → File[]</li>
</ul>`
  },
  {
    title: "🌊 Streams (Byte vs Character)",
    html: `
<ul>
  <li><b>Bytes</b>: <code>InputStream</code> / <code>OutputStream</code> → binarios (imágenes, .dat)</li>
  <li><b>Caracteres</b>: <code>Reader</code> / <code>Writer</code> → texto (UTF-8)</li>
  <li><b>Buffer</b>: <code>BufferedReader</code>, <code>BufferedWriter</code>, <code>BufferedInputStream</code>… → rendimiento</li>
  <li><b>Data</b>: <code>DataInputStream</code>/<code>DataOutputStream</code> → tipos primitivos</li>
  <li><b>Object</b>: <code>ObjectInputStream</code>/<code>ObjectOutputStream</code> → serialización</li>
</ul>`
  },
  {
    title: "💾 Serialización",
    html: `
<ul>
  <li>Clase debe implementar <code>Serializable</code> (interfaz marcadora)</li>
  <li>Definir <code>private static final long serialVersionUID = 1L;</code></li>
  <li><code>transient</code> → campos NO serializados</li>
  <li><code>static</code> → tampoco se serializan (son de la clase)</li>
  <li><b>Escribir</b>: <code>oos.writeObject(obj)</code></li>
  <li><b>Leer</b>: <code>(Tipo) ois.readObject()</code> → puede lanzar <code>ClassNotFoundException</code></li>
</ul>`
  },
  {
    title: "🎯 RandomAccessFile",
    html: `
<ul>
  <li>Modos: <code>"r"</code> solo lectura, <code>"rw"</code> lectura/escritura</li>
  <li><code>seek(pos)</code> → mover el puntero (posición absoluta en bytes)</li>
  <li><code>getFilePointer()</code> → posición actual</li>
  <li><code>length()</code> → tamaño del fichero en bytes</li>
  <li>Tamaños: <b>int</b>=4, <b>long</b>=8, <b>double</b>=8, <b>char</b>=2, <b>byte</b>=1</li>
  <li>Para ir al registro N de tamaño T: <code>seek(N * T)</code></li>
</ul>`
  },
  {
    title: "🟦 JSON con Jackson",
    html: `
<ul>
  <li><code>ObjectMapper mapper = new ObjectMapper();</code></li>
  <li><b>POJO → JSON</b>: <code>mapper.writeValue(file, obj)</code> / <code>writeValueAsString(obj)</code></li>
  <li><b>JSON → POJO</b>: <code>mapper.readValue(file, Clase.class)</code></li>
  <li>Indentar: <code>mapper.enable(SerializationFeature.INDENT_OUTPUT)</code></li>
  <li>Anotaciones: <code>@JsonProperty</code>, <code>@JsonIgnore</code>, <code>@JsonCreator</code>, <code>@JsonFormat</code></li>
  <li>Requiere: constructor sin argumentos + getters/setters</li>
</ul>`
  },
  {
    title: "🟧 XML con Jackson",
    html: `
<ul>
  <li><code>XmlMapper xml = new XmlMapper();</code> (paquete <code>jackson-dataformat-xml</code>)</li>
  <li><code>@JacksonXmlRootElement(localName="...")</code> → elemento raíz</li>
  <li><code>@JacksonXmlProperty(isAttribute=true)</code> → atributo en lugar de elemento</li>
  <li><code>@JacksonXmlElementWrapper(useWrapping=false)</code> → listas sin wrapper</li>
  <li><code>@JacksonXmlProperty(localName="x")</code> → renombrar</li>
  <li><code>@JsonIgnore</code> también funciona aquí</li>
</ul>`
  },
  {
    title: "🔍 Expresiones regulares",
    html: `
<ul>
  <li><code>\\d</code> dígito, <code>\\w</code> palabra, <code>\\s</code> espacio</li>
  <li><code>+</code> uno o más, <code>*</code> cero o más, <code>?</code> opcional</li>
  <li><code>^</code> inicio, <code>$</code> fin, <code>[abc]</code> clases</li>
  <li>Java: <code>Pattern p = Pattern.compile(regex);</code> → <code>Matcher m = p.matcher(text);</code></li>
  <li><code>m.find()</code>, <code>m.matches()</code>, <code>m.group()</code></li>
</ul>`
  }
];
