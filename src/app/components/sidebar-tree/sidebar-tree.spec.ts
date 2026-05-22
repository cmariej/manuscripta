import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarTree } from './sidebar-tree';

describe('SidebarTree', () => {
  let component: SidebarTree;
  let fixture: ComponentFixture<SidebarTree>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarTree],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarTree);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
