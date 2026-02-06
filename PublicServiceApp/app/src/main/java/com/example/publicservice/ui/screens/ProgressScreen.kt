package com.example.publicservice.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.navigation.NavController
import kotlinx.coroutines.delay

@Composable
fun ProgressScreen(navController: NavController) {
    var progress by remember { mutableStateOf(0f) }
    val totalTime = 120 * 60 * 1000L // 120 minutes in milliseconds
    val updateInterval = totalTime / 100 // for 100 steps

    LaunchedEffect(Unit) {
        for (i in 1..100) {
            delay(updateInterval)
            progress = i / 100f
        }
        navController.navigate("success")
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(text = "Sinkronisasi Data", style = MaterialTheme.typography.headlineMedium)
        Spacer(modifier = Modifier.height(32.dp))
        LinearProgressIndicator(
            progress = progress,
            modifier = Modifier.fillMaxWidth()
        )
        Spacer(modifier = Modifier.height(16.dp))
        Text(text = "${(progress * 100).toInt()}%")
    }
}
