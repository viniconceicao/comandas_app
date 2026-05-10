// Hook para máscaras de CPF e Telefone
export const useMasks = () => {
	const cleanCpf = (value) => {
		if (!value) return '';

		return value.replace(/\D/g, '');
	};

	const cleanPhone = (value) => {
		if (!value) return '';

		return value.replace(/\D/g, '');
	};

	const applyCpfMask = (value) => {
		if (!value) return '';

		const numbersOnly = cleanCpf(value);

		if (numbersOnly.length <= 3) {
			return numbersOnly;
		}

		if (numbersOnly.length <= 6) {
			return `${numbersOnly.slice(0, 3)}.${numbersOnly.slice(3)}`;
		}

		if (numbersOnly.length <= 9) {
			return `${numbersOnly.slice(0, 3)}.${numbersOnly.slice(3, 6)}.${numbersOnly.slice(6)}`;
		}

		return `${numbersOnly.slice(0, 3)}.${numbersOnly.slice(3, 6)}.${numbersOnly.slice(6, 9)}-${numbersOnly.slice(9, 11)}`;
	};

	const applyPhoneMask = (value) => {
		if (!value) return '';

		const numbersOnly = cleanPhone(value);

		if (numbersOnly.length <= 2) {
			return numbersOnly;
		}

		if (numbersOnly.length <= 7) {
			return `(${numbersOnly.slice(0, 2)}) ${numbersOnly.slice(2)}`;
		}

		return `(${numbersOnly.slice(0, 2)}) ${numbersOnly.slice(2, 7)}-${numbersOnly.slice(7, 11)}`;
	};

	return { applyCpfMask, applyPhoneMask, cleanCpf, cleanPhone };
};

export default useMasks;