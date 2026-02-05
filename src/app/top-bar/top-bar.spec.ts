// Importa herramientas de testing de Angular
import { ComponentFixture, TestBed } from '@angular/core/testing';

// Importa el componente que vamos a probar
import { TopBar } from './top-bar';

// Describe el conjunto de pruebas para TopBar
describe('TopBar', () => {

  // Variables para almacenar el componente y su fixture (entorno de prueba)
  let component: TopBar;
  let fixture: ComponentFixture<TopBar>;

  // Se ejecuta antes de cada prueba
  beforeEach(async () => {

    // Configura un módulo de prueba con el componente
    await TestBed.configureTestingModule({
      imports: [TopBar]  // Aquí se indica que queremos probar este componente
    })
      .compileComponents(); // Compila el HTML y CSS del componente

    // Crea una instancia del componente dentro del entorno de prueba
    fixture = TestBed.createComponent(TopBar);
    component = fixture.componentInstance;

    // Espera a que Angular termine de inicializar el componente y su vista
    await fixture.whenStable();
  });

  // La prueba real: verifica que el componente se ha creado correctamente
  it('should create', () => {
    expect(component).toBeTruthy(); // Debe existir y no ser null/undefined
  });
});
