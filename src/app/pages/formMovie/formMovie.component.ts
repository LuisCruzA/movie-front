import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MovieService } from '../../services/movie-service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';



@Component({
  selector: 'app-form-movie',
  imports: [FormsModule],
  templateUrl: './formMovie.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormMovieComponent { 
  private router = inject(Router);
  private movieService = inject(MovieService);
  newMovie: Movie ={
    title:'',
    sinopsis:'',
    genre:'',
    releaseYear:0,
    poster_url:'',
    rating:0
  }
  saveMovie() {
    console.log(this.newMovie);
  
    this.movieService.postMovie(this.newMovie).subscribe({
      next: (pelicula) => {
        console.log('pelicula guardada::', pelicula);
        
        // Mostrar alerta de éxito cuando la película se guarda correctamente
        Swal.fire({
          title: '¡Película guardada!',
          text: 'La película ha sido guardada exitosamente.',
          icon: 'success',
          confirmButtonText: 'Ok'
        }).then(() => {
          // Redirigir a la lista de películas después de la alerta
          this.router.navigate(['/table-movies']);
        });
      },
      error: (error) => {
        console.log('error al guardar la pelicula:', error);
  
        // Mostrar alerta de error si algo sale mal
        Swal.fire({
          title: 'Error',
          text: 'Hubo un problema al guardar la película.',
          icon: 'error',
          confirmButtonText: 'Ok'
        });
      }
    });
  }
  

  

 
}



