import { AfterViewInit, ChangeDetectorRef ,Component, ViewChild } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { Profile } from '../profile';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ProfileService } from '../profile.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  imports: [MatFormFieldModule,MatInputModule,MatIconModule,MatButtonModule,MatTableModule, FormsModule, CommonModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements AfterViewInit {
  displayedColumns: string[] = ['id', 'name', 'email', 'address', 'edit', 'delete'];
  dataSource = new MatTableDataSource<Profile>();

  filteredProfiles:Profile[]=[];
  profiles:Profile[]=[];

  

  constructor(private profileService:ProfileService, private cdr: ChangeDetectorRef){}

  profile:Profile={
    id:0,
    name:'',
    email:'',
    address:''
  }

  ngAfterViewInit(): void {
    this.profileService.getProfiles().subscribe((data)=>{
      this.profiles=data;
      this.dataSource.data = data;
      this.cdr.detectChanges();
      
  
    });
  }

  addUpdateProfile(Profile:Profile){
    if(this.profile.id!==0){
      //update profile
      this.profileService.updateProfile(this.profile).subscribe({
        next:(data)=>{
          console.log("Profile Updated Successfuly");
          window.location.reload();
        },
        error:(err)=>{
          console.log(err);
          
        }
      })


    }else{
      //create profile
      this.profileService.createProfile(this.profile).subscribe({
        next:(data)=>{
          console.log("New Profile Created Successfuly");
          window.location.reload();
        },
        error:(err)=>{
          console.log(err);
          
        }
      })
    }
  }

  deleteProfile(id:Number){
    const isConfirm=window.confirm("Are you sure you want to Delete ?");
    if(isConfirm){
      this.profileService.deleteProfile(id).subscribe((data)=>{
      this.profiles=this.profiles.filter(item=>item.id!=id);
      })
      window.location.reload();
    }    
    
  }


  setProfile(profile:Profile){
    this.profile.id=profile.id;
    this.profile.address=profile.address;
    this.profile.email=profile.email;
    this.profile.name=profile.name;
  }
  searchProfile(input:string){
    this.filteredProfiles=this.profiles.filter(item=>item.name.toLowerCase().includes(input.toLowerCase()) ||
    item.email.toLowerCase().includes(input.toLowerCase()) ||
    item.address.toLowerCase().includes(input.toLowerCase())
  )

  this.dataSource.data = this.filteredProfiles;

  }

}


