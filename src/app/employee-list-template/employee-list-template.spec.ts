import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeListTemplate } from './employee-list-template';

describe('EmployeeListTemplate', () => {
  let component: EmployeeListTemplate;
  let fixture: ComponentFixture<EmployeeListTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeListTemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeListTemplate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
