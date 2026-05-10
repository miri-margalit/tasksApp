import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasksScreen } from './tasks-screen';

describe('TasksScreen', () => {
  let component: TasksScreen;
  let fixture: ComponentFixture<TasksScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasksScreen],
    }).compileComponents();

    fixture = TestBed.createComponent(TasksScreen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
