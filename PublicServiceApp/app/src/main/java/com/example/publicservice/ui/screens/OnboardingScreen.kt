package com.example.publicservice.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.navigation.NavController

@Composable
fun OnboardingScreen(navController: NavController) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(text = "Onboarding", style = MaterialTheme.typography.headlineMedium)
        Text(text = "Learn about the public service registration process.")
        Spacer(modifier = Modifier.height(32.dp))
        Button(onClick = { navController.navigate("login") }) {
            Text("Next")
        }
    }
}
