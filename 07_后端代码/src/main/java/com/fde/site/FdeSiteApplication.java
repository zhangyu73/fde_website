package com.fde.site;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * FDE 服务个人网站 - 后端启动类
 */
@SpringBootApplication
@MapperScan("com.fde.site.mapper")
public class FdeSiteApplication {

    public static void main(String[] args) {
        SpringApplication.run(FdeSiteApplication.class, args);
        System.out.println("=========================================");
        System.out.println("  FDE 服务个人网站后端启动成功  端口 8083");
        System.out.println("  Swagger: http://localhost:8083/swagger-ui.html");
        System.out.println("=========================================");
    }
}
