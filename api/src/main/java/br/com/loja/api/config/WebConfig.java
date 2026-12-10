package br.com.loja.api.config;

import java.time.Duration;

import org.springframework.context.annotation.Configuration;
import org.springframework.http.CacheControl;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
class WebConfig implements WebMvcConfigurer {

	private final LojaProperties props;

	WebConfig(LojaProperties props) {
		this.props = props;
	}

	@Override
	public void addResourceHandlers(ResourceHandlerRegistry registry) {
		String pasta = props.uploads().toAbsolutePath().normalize().toUri().toString();
		registry.addResourceHandler("/uploads/*")
				.addResourceLocations(pasta.endsWith("/") ? pasta : pasta + "/")
				.setCacheControl(CacheControl.maxAge(Duration.ofDays(365)).immutable());
	}
}
