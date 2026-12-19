package com.jobspot.service;

import com.jobspot.dto.ResetPasswordRequestDto;
import com.jobspot.entity.User;
import com.jobspot.exceptions.UserNotFoundExceptions;
import com.jobspot.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public void resetPassword(ResetPasswordRequestDto request){

        if(request.getNewPassword().isEmpty() ||
           request.getRepeatNewPassword().isEmpty() ||
           request.getCurrentPassword().isEmpty())
        {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Un anumit camp e gol!!");
        }

        Object principals = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        Long userId = Long.parseLong(principals.toString());

        User user = userRepository.findById(userId)
                .orElseThrow(UserNotFoundExceptions::new);

        if(!passwordEncoder.matches(request.getCurrentPassword(),
                user.getPassword()))
        {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Parola introdusa e incorecta!!");
        }

        if(!request.getNewPassword().equals(request.getRepeatNewPassword())){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Parolele noi nu coincid");
        }

        if(request.getCurrentPassword().equals(request.getNewPassword()))
        {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Parola noua trebuie sa fie diferita de cea veche");
        }





        user.setPassword(passwordEncoder.encode(request.getNewPassword()));

        userRepository.save(user);
    }


}
