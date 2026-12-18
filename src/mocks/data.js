// Datos de ejemplo del backend mock de "Lecturas para Todos".
// Las copias prestadas y disponibles se calculan a partir de los préstamos activos,
// de modo que la información de REST y GraphQL sea siempre coherente.

export const LIMITE_POR_GENERO = 10;

// [id, título, autor, género, copias totales]
const catalogo = [
  ['l01', 'Don Quijote de la Mancha', 'Miguel de Cervantes', 'Novela', 4],
  ['l02', 'Cien años de soledad', 'Gabriel García Márquez', 'Novela', 3],
  ['l03', 'La casa de los espíritus', 'Isabel Allende', 'Novela', 3],
  ['l04', 'Pedro Páramo', 'Juan Rulfo', 'Novela', 2],
  ['l05', 'Rayuela', 'Julio Cortázar', 'Novela', 2],
  ['l06', 'La sombra del viento', 'Carlos Ruiz Zafón', 'Novela', 3],
  ['l07', 'Crimen y castigo', 'Fiódor Dostoievski', 'Novela', 2],
  ['l08', 'Orgullo y prejuicio', 'Jane Austen', 'Novela', 3],
  ['l09', 'Los miserables', 'Victor Hugo', 'Novela', 2],
  ['l10', 'El túnel', 'Ernesto Sabato', 'Novela', 2],
  ['l11', 'La ciudad y los perros', 'Mario Vargas Llosa', 'Novela', 2],
  ['l12', 'Madame Bovary', 'Gustave Flaubert', 'Novela', 2],
  ['l13', 'Fahrenheit 451', 'Ray Bradbury', 'Ciencia ficción', 3],
  ['l14', '1984', 'George Orwell', 'Ciencia ficción', 4],
  ['l15', 'Dune', 'Frank Herbert', 'Ciencia ficción', 3],
  ['l16', 'Fundación', 'Isaac Asimov', 'Ciencia ficción', 2],
  ['l17', 'Solaris', 'Stanisław Lem', 'Ciencia ficción', 2],
  ['l18', 'Un mundo feliz', 'Aldous Huxley', 'Ciencia ficción', 3],
  ['l19', 'Asesinato en el Orient Express', 'Agatha Christie', 'Misterio', 3],
  ['l20', 'El sabueso de los Baskerville', 'Arthur Conan Doyle', 'Misterio', 2],
  ['l21', 'El nombre de la rosa', 'Umberto Eco', 'Misterio', 2],
  ['l22', 'Los hombres que no amaban a las mujeres', 'Stieg Larsson', 'Misterio', 3],
  ['l23', 'Diez negritos', 'Agatha Christie', 'Misterio', 2],
  ['l24', 'El Hobbit', 'J. R. R. Tolkien', 'Fantasía', 4],
  ['l25', 'El Señor de los Anillos', 'J. R. R. Tolkien', 'Fantasía', 3],
  ['l26', 'Harry Potter y la piedra filosofal', 'J. K. Rowling', 'Fantasía', 4],
  ['l27', 'Las crónicas de Narnia', 'C. S. Lewis', 'Fantasía', 2],
  ['l28', 'Un mago de Terramar', 'Ursula K. Le Guin', 'Fantasía', 2],
  ['l29', 'El nombre del viento', 'Patrick Rothfuss', 'Fantasía', 3],
  ['l30', 'Sapiens', 'Yuval Noah Harari', 'Historia', 3],
  ['l31', 'Armas, gérmenes y acero', 'Jared Diamond', 'Historia', 2],
  ['l32', 'SPQR', 'Mary Beard', 'Historia', 2],
  ['l33', 'Los cañones de agosto', 'Barbara Tuchman', 'Historia', 2],
  ['l34', 'Veinte poemas de amor y una canción desesperada', 'Pablo Neruda', 'Poesía', 3],
  ['l35', 'Desolación', 'Gabriela Mistral', 'Poesía', 2],
  ['l36', 'Rimas y leyendas', 'Gustavo Adolfo Bécquer', 'Poesía', 2],
];

const generarIsbn = (indice) =>
  `978-956-${String(1200 + indice * 13).padStart(4, '0')}-${(indice % 9) + 1}-${indice % 10}`;

export const libros = catalogo.map(([id, titulo, autor, genero, copiasTotales], indice) => ({
  id,
  titulo,
  autor,
  isbn: generarIsbn(indice + 1),
  genero,
  copiasTotales,
}));

export const usuarios = [
  { id: 'u1', nombre: 'Camila Rojas', email: 'camila.rojas@correo.cl' },
  { id: 'u2', nombre: 'Diego Fuentes', email: 'diego.fuentes@correo.cl' },
  { id: 'u3', nombre: 'Valentina Soto', email: 'valentina.soto@correo.cl' },
  { id: 'u4', nombre: 'Matías Herrera', email: 'matias.herrera@correo.cl' },
  { id: 'u5', nombre: 'Fernanda Lagos', email: 'fernanda.lagos@correo.cl' },
];

// Préstamos (con estado activo o devuelto)
export const prestamos = [
  { id: 'p01', libroId: 'l01', usuarioId: 'u1', fechaPrestamo: '2026-01-10', fechaDevolucion: '2026-01-24', estado: 'devuelto' },
  { id: 'p02', libroId: 'l14', usuarioId: 'u1', fechaPrestamo: '2026-02-05', fechaDevolucion: '2026-02-19', estado: 'activo' },
  { id: 'p03', libroId: 'l13', usuarioId: 'u2', fechaPrestamo: '2026-01-15', fechaDevolucion: '2026-01-29', estado: 'devuelto' },
  { id: 'p04', libroId: 'l24', usuarioId: 'u3', fechaPrestamo: '2026-02-10', fechaDevolucion: '2026-02-24', estado: 'devuelto' },
  { id: 'p05', libroId: 'l19', usuarioId: 'u3', fechaPrestamo: '2026-02-15', fechaDevolucion: '2026-03-01', estado: 'activo' },
  { id: 'p06', libroId: 'l30', usuarioId: 'u4', fechaPrestamo: '2026-02-20', fechaDevolucion: '2026-03-06', estado: 'activo' },
  { id: 'p07', libroId: 'l34', usuarioId: 'u4', fechaPrestamo: '2026-02-25', fechaDevolucion: '2026-03-11', estado: 'activo' },
  { id: 'p08', libroId: 'l02', usuarioId: 'u5', fechaPrestamo: '2026-03-01', fechaDevolucion: '2026-03-15', estado: 'activo' },
  { id: 'p09', libroId: 'l15', usuarioId: 'u5', fechaPrestamo: '2026-03-05', fechaDevolucion: '2026-03-19', estado: 'activo' },
];

// Géneros únicos (ordenados alfabéticamente)
export const GENEROS = [...new Set(libros.map((libro) => libro.genero))].sort();

// Devuelve los préstamos activos de un libro
export const prestamosActivosDe = (libroId) =>
  prestamos.filter((prestamo) => prestamo.libroId === libroId && prestamo.estado === 'activo');

// Devuelve un libro con copiasPrestadas y copiasDisponibles calculadas
export const conCopias = (libro) => {
  const copiasPrestadas = prestamosActivosDe(libro.id).length;
  return {
    ...libro,
    copiasPrestadas,
    copiasDisponibles: libro.copiasTotales - copiasPrestadas,
  };
};

// Busca un libro por ID
export const buscarLibro = (id) => libros.find((libro) => libro.id === id) || null;

// Busca un usuario por ID
export const buscarUsuario = (id) => usuarios.find((usuario) => usuario.id === id) || null;