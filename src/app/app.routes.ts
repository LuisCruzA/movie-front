import { Routes } from '@angular/router';
import { TableMoviesComponent } from './pages/tableMovies/tableMovies.component';
import { FormMovieComponent } from './pages/formMovie/formMovie.component';
import { MoviesComponent } from './pages/movies/movies.component';

export const routes: Routes = [
    {
        path:'table-movies',
        component: TableMoviesComponent
    },
    {
        path:'add-movie',
        component:FormMovieComponent
    },
    {path:'movies',
        component:MoviesComponent
    },
    {
        path:'**',
        pathMatch:'full',
        redirectTo:'table-movies'
    }
];
