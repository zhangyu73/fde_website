package com.fde.site.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * OpenAPI 配置（Swagger UI / APIfox 可直接导入）
 */
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("FDE 服务个人网站 API")
                        .version("1.0.0")
                        .description("FDE 企业服务个人品牌站 - 大屏设计与部署 / 工业物联网平台 / 场景升级服务 内容接口")
                        .contact(new Contact().name("FDE").email("fde_delivery@163.com")));
    }
}
