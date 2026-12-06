import { TestBed } from '@angular/core/testing';
import { MenuCategory } from './menu-category';

describe('MenuCategory', () => {
  let service: MenuCategory;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MenuCategory);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
