package com.jobspot.controller;

import com.jobspot.config.JwtConfig;
import com.jobspot.dto.AuthRequestDto;
import com.jobspot.dto.JwtResponse;
import com.jobspot.dto.ResetPasswordRequestDto;
import com.jobspot.entity.User;
import com.jobspot.exceptions.UserNotFoundExceptions;
import com.jobspot.repository.UserRepository;
import com.jobspot.service.AuthService;
import com.jobspot.service.Jwt;
import com.jobspot.service.JwtService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthenticationController {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final AuthService authService;
    private final UserRepository userRepository;
    private final JwtConfig jwtConfig;


    @PostMapping("/reset-password")
    public ResponseEntity<Void>resetPassword(@Valid @RequestBody ResetPasswordRequestDto request){

        authService.resetPassword(request);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/login")
    public ResponseEntity<JwtResponse> login(
            @Valid @RequestBody AuthRequestDto request,
            HttpServletResponse response)
    {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(UserNotFoundExceptions::new);

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                ));
        String accessToken = jwtService.generateAccessToken(user).toString();
        String refreshToken = jwtService.generateRefreshToken(user).toString();

        ResponseCookie cookie = ResponseCookie.from("refreshToken", refreshToken)
                .httpOnly(true)
                .secure(true)
                .sameSite("None")
                .partitioned(true)
                .path("/api/auth/refresh")
                .maxAge(jwtConfig.getRefreshTokenTime())
                .build();

        response.addHeader("Set-Cookie", cookie.toString());

        return ResponseEntity.ok(new JwtResponse(accessToken));
    }

    @PostMapping("/refresh")
    public ResponseEntity<JwtResponse> getRefreshToken(
            @CookieValue(value = "refreshToken", required = false) String refreshToken)
    {

        if (refreshToken == null || refreshToken.isBlank()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Jwt jwt = jwtService.parseToken(refreshToken);

        if (jwt == null || jwt.isExpired()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        User user = userRepository.findById(jwt.getUserIdFromToken()).orElseThrow();
        String accessToken = jwtService.generateAccessToken(user).toString();

        return ResponseEntity.ok(new JwtResponse(accessToken));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout (HttpServletResponse response)
    {

        ResponseCookie cookie = ResponseCookie.from("refreshToken", "")
                .httpOnly(true)
                .secure(true)
                .sameSite("None")
                .partitioned(true)
                .path("/api/auth/refresh")
                .maxAge(0)
                .build();

        response.addHeader("Set-Cookie", cookie.toString());
        return ResponseEntity.noContent().build();
    }


}
