import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiningTable } from './dining-table';

describe('DiningTable', () => {
  let component: DiningTable;
  let fixture: ComponentFixture<DiningTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiningTable],
    }).compileComponents();

    fixture = TestBed.createComponent(DiningTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
