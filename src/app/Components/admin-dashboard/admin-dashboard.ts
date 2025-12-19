import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../AuthGaurd/auth';
import { BlogService, Blog } from '../../Service/blogs';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css'],
})
export class AdminDashboard implements OnInit {
  title = '';
  content = '';
  category = '';

  // Editing state
  editingId: number | null = null;
  editTitle = '';
  editContent = '';
  editCategory = '';

  blogs: Blog[] = [];

  constructor(
    private blogService: BlogService,
    private auth: Auth
  ) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh() {
    this.blogs = this.blogService.getBlogs();
  }

  addBlog() {
    if (!this.title || !this.content) return;
    this.blogService.addBlog({
      title: this.title,
      content: this.content,
      category: this.category,
      author: 'Admin'
    });

    this.title = '';
    this.content = '';
    this.category = '';
    this.refresh();
  }

  deleteBlog(id: number) {
    if (!confirm('Delete this blog?')) return;
    this.blogService.deleteBlog(id);
    this.refresh();
  }

  startEdit(blog: Blog) {
    this.editingId = blog.id;
    this.editTitle = blog.title;
    this.editContent = blog.content;
    this.editCategory = blog.category;
  }

  saveEdit() {
    if (this.editingId == null) return;
    const ok = this.blogService.updateBlog(this.editingId, {
      title: this.editTitle,
      content: this.editContent,
      category: this.editCategory
    });
    if (ok) {
      this.editingId = null;
      this.editTitle = '';
      this.editContent = '';
      this.editCategory = '';
      this.refresh();
    }
  }

  cancelEdit() {
    this.editingId = null;
    this.editTitle = '';
    this.editContent = '';
    this.editCategory = '';
  }

  logout() {
    this.auth.logout();
  }
}
