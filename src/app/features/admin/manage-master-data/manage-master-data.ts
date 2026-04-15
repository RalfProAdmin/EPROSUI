import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-manage-master-data',
  templateUrl: './manage-master-data.html',
  styleUrls: ['./manage-master-data.css']
})
export class ManageMasterData implements OnInit {
  skills: any[] = [];
  locations: any[] = [];
  
  newSkill: string = '';
  newLocation: string = '';

  constructor() {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    // this.masterService.getSkills().subscribe(res => this.skills = res);
    // this.masterService.getLocations().subscribe(res => this.locations = res);
  }

  // addSkill() {
  //   if (!this.newSkill.trim()) return;
  //   // this.masterService.saveSkill({ skillName: this.newSkill }).subscribe(() => {
  //   //   this.newSkill = '';
  //   //   this.loadData();
  //   });
  //}

  // deleteSkill(id: number) {
  //   if(confirm('Are you sure? This may affect existing job postings.')) {
  //     this.masterService.deleteSkill(id).subscribe(() => this.loadData());
  //   }
  // }

  // Similar methods for addLocation and deleteLocation...
}