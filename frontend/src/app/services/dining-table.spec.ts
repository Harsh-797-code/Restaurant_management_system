import { TestBed } from '@angular/core/testing';
import { DiningTable } from './dining-table';

describe('DiningTable', () => {
  let service: DiningTable;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DiningTable);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
