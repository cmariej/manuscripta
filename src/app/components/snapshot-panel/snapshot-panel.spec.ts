import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SnapshotPanel } from './snapshot-panel';

describe('SnapshotPanel', () => {
  let component: SnapshotPanel;
  let fixture: ComponentFixture<SnapshotPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SnapshotPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(SnapshotPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
