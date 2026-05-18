package com.project.Dental_System.Auth.model;

public enum Role {
    USER,
    RADIOLOGIST,
    ADMIN;

    // Method to get the role name
    public String getRoleName() {
        return this.name(); }
}



