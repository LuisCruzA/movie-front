import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MovieService } from '../../services/movie-service'
import Swal from 'sweetalert2';

@Component({
  selector: 'app-table-movies',
  imports: [],
  templateUrl: './tableMovies.component.html',
  //  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableMoviesComponent {
movies:Movie[] = [];
private router = inject(Router);
private MovieService = inject(MovieService);

  agregarPelicula() {
    this.router.navigate(['/add-movie']);
  }
  // En tu componente
getStars(rating: number): any[] {
  return new Array(rating);
}
  constructor() {
    this.getMovies();
  }
  getMovies() {
    this.MovieService.getMovies().subscribe({
      next: (pelis) => {
        console.log(pelis);
        this.movies = pelis;
      },
      error: (error) => {
        console.error('Error fetching movies:', error);
      }
    });
  }

  borrarPelicula(id: number | undefined) {
    if (id === undefined) {
      console.error('ID de la película no disponible');
      return;
    }
  
    Swal.fire({
      title: '¿Estás seguro?',
      text: "¡No podrás revertir esta acción!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar'
    }).then((result) => {
      if (result.isConfirmed) {
        // Llamamos al servicio para eliminar la película
        this.MovieService.deleteMovie(id).subscribe({
          next: (pel) => {
            console.log(pel);
            this.movies = this.movies.filter(movie => movie.id !== id);
            Swal.fire(
              '¡Eliminado!',
              'La película ha sido eliminada exitosamente.',
              'success'
            );
          },
          error: (error) => {
            console.error('Error borrando película', error);
            Swal.fire(
              'Error',
              'Hubo un problema al eliminar la película.',
              'error'
            );
          }
        });
      }
    });
  


}}