package br.com.loja.api.erro;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

@RestControllerAdvice
class TratadorDeErros extends ResponseEntityExceptionHandler {

	@ExceptionHandler
	ResponseEntity<ProblemDetail> negocio(ErroDeNegocio e) {
		ProblemDetail problema = ProblemDetail.forStatusAndDetail(e.status(), e.getMessage());
		problema.setProperty("erros", e.erros());
		return ResponseEntity.status(e.status()).body(problema);
	}

	@Override
	protected ResponseEntity<Object> handleMethodArgumentNotValid(MethodArgumentNotValidException e,
			HttpHeaders headers, HttpStatusCode status, WebRequest request) {
		Map<String, String> erros = new LinkedHashMap<>();
		e.getBindingResult().getFieldErrors()
				.forEach(f -> erros.putIfAbsent(f.getField(), f.getDefaultMessage()));
		ProblemDetail problema = ProblemDetail.forStatusAndDetail(status, "Confira os campos destacados.");
		problema.setProperty("erros", erros);
		return ResponseEntity.status(status).body(problema);
	}

	@Override
	protected ResponseEntity<Object> handleMaxUploadSizeExceededException(MaxUploadSizeExceededException e,
			HttpHeaders headers, HttpStatusCode status, WebRequest request) {
		return ResponseEntity.status(status)
				.body(ProblemDetail.forStatusAndDetail(status, "Cada foto pode ter no máximo 5 MB."));
	}
}
