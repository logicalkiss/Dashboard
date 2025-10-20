import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from './user.service';
import { User } from './user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  user: User = { id: 0, name: '', email: '', role: '' };
  isEdit = false;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private userService: UserService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      const found = this.userService.getUser(+id);
      if (found) {
        this.user = { ...found };
        this.isEdit = true;
      }
    }
  }

  saveUser() {
    if (this.isEdit) {
      this.userService.updateUser(this.user);
    } else {
      this.userService.addUser(this.user);
    }
    this.router.navigate(['/users']);
  }
}
