package ru.rom.site_info.dto;

import lombok.Data;

@Data
public class RepairRequest {

    private String name;
    private String phone;
    private String problem;
}
