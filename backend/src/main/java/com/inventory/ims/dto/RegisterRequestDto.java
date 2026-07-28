package com.inventory.ims.dto;

import com.inventory.ims.entity.Role;
import lombok.Data;

@Data
public class RegisterRequestDto {
    private String username;
    private String email;
    private String password;
    private Role role;
}
